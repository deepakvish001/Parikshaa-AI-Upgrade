## Samasya

**Har plan ke liye pata karo ki ek shed ko kya rakhna hai, phir kitni rows aati hain, aur kaunsa plan ek saath sabse zyada rows par train karta hai.**

```text
Input               Output
1                   2880 112 1
1 4 8 10 2 3000 3   1536 72 20
1 1 0               1800 112 10
2 1 0               2
1 2 1
```

Bina kaate shed mein 180 numbers hain, har ek 16 bytes, yaani 3000 mein se 2880 bytes, isliye 112 ki ek row aati hai. Model ko do mein kaatne par 20 rows ki jagah bachti hai.

## Samasya samjho

- `d` numbers wali lines kabhi chhoti nahi hoti, isliye do mein kaatne se bill aadha nahi hota.
- Dono rounding upar ki taraf hain: shed ko sabse bade hisse ki jagah chahiye.
- Sabse achha plan saare `g` groups ki rows ginta hai, par `k` sheds mein kata model unhi rows par train karta hai.

> **Note:** Row aane se pehle ke bill ka teen chauthai Adam hai. Isiliye baantna usi se shuru hota hai.

## Hal tak pahuncho

### Example 1: ek chhota plan

P = 100, g = 4, z = 2, cap = 1000 aur 90 bytes har row lo. Ek hissa 25 numbers hai. Weights 200, gradients 50, Adam 300: 550 bytes. Baaki 450 bytes mein theek 5 rows aati hain, saare groups mein 20.

**Kyun ye example?** Isme dikhta hai ki har tarah ki memory apni ginti khud chunti hai, 100 ya 25.

### Brute force

Har plan ke liye har layer ki har table par chalo. 200 layers aur 20,000 plans ke saath ye plain Python mein 24 million chhote steps hain.

### Optimal

Saari layers ek jaisi hain, isliye $P$ ek chhota formula hai: word table, plus `L` guna ek layer ka hissa, plus bina kati lines. `k`, `g` aur `z` ko poore columns maano. `np.where` har tarah ki memory ke liye $P$ ya hissa chunta hai. `cap` se bill ghatao, 0 par ruk jao, aur ek row ke bytes se divide karo. Saare groups ki rows se sort karo, phir sheds se; stable sort pehle wale plan ko aage rakhta hai.

## Code likho

Input padho, `shed_bills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: Adam ke sirf do averages ginna. 2-byte weights ke saath use ek exact copy bhi chahiye, warna chhote steps rounding mein kho jaate.

**Har number se poocho ki use kaun rakhta hai, kitni baar, aur kitne bytes mein.**
