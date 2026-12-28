## Samasya

**Chhote network ki scoring theek karo taaki clip ka score sirf clip par depend kare aur score dena koi nishaan na chhode.**

```text
Input       Output
1           21.384177
1 1 3 0.5   21.384177 10.000000
2           2.000000
3           2.500000
10
L 2
1
3
S 1
4
S 2
4
0
```

Clip 4 do baar aati hai, ek baar akeli aur ek baar clip 0 ke saath, aur dono baar score 21.384177 hai. Mila hua program pehle 10 deta hai.

## Samasya samjho

- `L` batches running values ko sikhate hain; `S` batches unhe sirf padhte hain.
- Learning se pehle mean 0 aur variance 1 hai.
- Case ki aakhri do lines dikhati hain ki score dene se network badla ya nahi.

> **Note:** Bade tools mein iske liye ek switch hota hai, training ya evaluation. Use bhoolna chalu models ki sabse aam galtiyon mein se hai, kyunki bade mile-jule batches par sab lagbhag sahi dikhta hai.

## Hal tak pahuncho

### Example 1: loudness 6 do batches mein

Running mean 4 aur variance 4 hai, isliye loudness 6 hamesha (6 - 4) / 2 = 1 deti hai. 2 ke saath batch ka mean 4 aur variance 4 hai: yahan bhi 1, aur galti chhupi rehti hai. 10 ke saath mean 8 hai, aur wahi clip -1 par gir jaati hai.

**Kyun ye example?** Isme ek lucky batch ke bagal mein ek unlucky batch dikhta hai.

### Brute force

Seedhe loops se ek baar mein ek clip aur ek unit. Kaam utna hi hai, har clip par d · h steps.

### Optimal

Pucho ki score mein kya aa sakta hai: clip, weights aur rakhi hui values. Program `H.mean` aur `H.var` se batch ko bhi andar aane deta hai, isliye akeli clip apne aap se hi compare hoti hai aur 0 deti hai. Unki jagah `net["mean"]` aur `net["var"]` padho. Phir update hata do, warna har scoring batch network ko sikhata rahega.

## Code likho

Input padho, `score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(all clips · d · h) hai aur extra space O(n · h) hai.

Aam galti: Aadhi marammat: pehle scores sahi dikhte hain, par running values har batch ke saath khisakti rehti hain.

**Batches se seekho, yaaddasht se jawab do.**
