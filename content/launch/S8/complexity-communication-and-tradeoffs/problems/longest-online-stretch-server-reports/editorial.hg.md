## Samasya

**Servers ki reports se poore log ka sabse lamba online run nikalo.**

```text
Input     Output
4         6
5 2 1 2
3 3 3 3
4 2 0 2
6 0 4 4
```

Server 1 ke aakhir me 1 online minute hai, server 2 poora online hai 3 minutes, aur server 3 ke shuru me 2 hain. Milkar 6 bante hain.

## Samasya samjho

- Blocks kram me hain aur unke beech koi gap nahi.
- Ek block ke andar ke saare runs `best` me pehle se aa jaate hain.
- Seema paar karne wala run ek block ka aakhir, poore blocks, aur doosre ka shuru use karta hai.

> **Note:** Ye wahi follow-up hai: "data ek machine par fit na ho to?" Har machine se chaar numbers kaafi hain.

## Hal tak pahuncho

### Example 1: poore block se guzarta run

Reports `(5, 0, 3, 3)`, `(2, 2, 2, 2)` aur `(4, 1, 0, 1)` lo. Aage le jaane wala run 3 hai, phir poora block use 5 banata hai. Aakhri block apna start 1 jodta hai, to jawab 6 hai.

**Kyun ye example?** Isme wo ek case dikhta hai jahan run badhta rehta hai: aisa block jisme koi offline minute nahi.

### Brute force

Minutes dobara banao aur scan karo. Blocks me hazaaron billion minutes ho sakte hain, to ye chal hi nahi sakta.

### Optimal

Reports kram se padho aur `run` rakho, yaani maujooda seema par khatam hone wala online run. Ek candidate `run + start` hai, doosra `best`. Phir agar block poora online hai (`start` barabar `len`), to `run` me `len` jodo; warna wo `end` ban jaata hai. Har report ek baar use hoti hai, aur kuch store nahi hota.

## Code likho

Input padho, `longestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-online-stretch-server-run]]

Time complexity O(m) hai aur extra space O(1) hai.

Aam galti: har block par `run = end` kar dena. Tab poora block apne se pehle ke minutes bhool jaata hai. 64 bits bhi use karo.

**Bante hue data ke liye chhoti summary bhejo jo padosi ki summary se jud sake.**
