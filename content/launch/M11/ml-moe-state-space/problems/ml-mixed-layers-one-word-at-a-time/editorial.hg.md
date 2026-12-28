## Samasya

**Ek ek word lene wale reader ko theek karo, taaki wo poore text ko har layer se guzaarne ke barabar jawab de.**

```text
Input      Output
1          36.000000
2 1 4 SA   -21.000000
0.5        5
2
1
0
1
4
30
-20
```

Layer S 30 ko 32 aur -20 ko -21 banati hai. Layer A ab tak ki values ka average leti hai: pehle word par 4, phir (4 - 4) / 2 = 0. Jawab 36 aur -21 hain.

## Samasya samjho

- Layer 2 wahi store karti hai jo usne khud dekha: layer 1 ka output, scale kiya hua.
- Window mein abhi wala word bhi ginta hai.
- Layer S ka kharch `d` numbers hai, text kitna bhi lamba ho.

> **Note:** Hybrid models isi liye hain: zyada layers ka store chhota aur tay hai, aur kuch attention layers phir bhi theek theek word dhoondh sakti hain.

## Hal tak pahuncho

### Example 1: ek channel par do layers S

Dono layers mein a = 0.5, b = 1, c = 1 lo aur words 1 aur 1; akela positive number scale hokar 1 banta hai. Word 1: dono states 1 hain, isliye x 1, 2, 3 hota hai. Word 2: dono states 1.5 hain, isliye x 1, 2.5, 4 hota hai. Kharab class mein dono ki ek hi state hai: word 1 par wo 1 aur phir 1.5 banti hai, isliye jawab 3 nahi, 3.5 aata hai.

**Kyun ye example?** Saanjhi state dikhane ke liye ek hi word kaafi hai.

### Brute force

Har naye word par poora text dobara chalao. Store nahi chahiye, par 1,500 words par har layer mein das laakh se zyada word steps lagte hain.

### Optimal

Do sudhaar. Pehla, store mein har layer number ki apni jagah banao. Doosra, nayi key aur value jodo aur uske baad hi aakhri `w` rakho; pehle `w` purani rakhne se `w + 1` ho jaati hain. Dono ke baad size bas rakhe hue numbers ki ginti hai.

## Code likho

Ek `WordReader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n w d) for a layer A and O(n d) for a layer S hai aur extra space O(w d) for a layer A and O(d) for a layer S hai.

Aam galti: Dono mein se sirf ek theek karna. Aise pattern se jaancho jismein letter dohraya ho, aur aise text se jo window se lamba ho.

**Store layer ka hota hai, layer ki kism ka nahi.**
