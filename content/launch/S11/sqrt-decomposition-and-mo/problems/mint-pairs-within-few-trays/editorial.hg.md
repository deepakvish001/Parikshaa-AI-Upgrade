## Samasya

**Har sawaal par trays ke wo jode gino jo zyada se zyada D door hain, jisme mint a pehle aur mint b baad me ho.**

```text
Input           Output
7 4 2           4
1 1 2 1 2 2 3   1
1 2             2
2 1             0
2 3
3 1
```

Mint 1 trays 1, 2 aur 4 me hai, aur mint 2 trays 3, 5 aur 6 me. D = 2 par trays 1 aur 2 dono tray 3 tak pahunchte hain, aur tray 4, trays 5 aur 6 tak. Isse 4 milta hai.

## Samasya samjho

- `mint[i]` tray `i` wale coin ka mint hai.
- Pair ke liye `i < j` aur `j - i ≤ D` chahiye, to `(a, b)` aur `(b, a)` alag ho sakte hain.
- Jis mint ka koi coin nahi uska jawab 0 hai.

> **Note:** a = b hone par bhi coin apne saath pair nahi banata, kyunki i < j hai.

## Hal tak pahuncho

### Example 1: ek bada mint aur ek chhota mint

Trays ke mints 2 2 2 9 2 lo aur D = 2, aur (9, 2) poocho. Mint 9 ka coin tray 4 me hai, aur uske baad 2 trays ke andar sirf tray 5 hai. To ginti 1 hai. (2, 9) ke liye trays 2 aur 3, tray 4 tak pahunchte hain, to ginti 2 hai.

**Kyun ye example?** Isse dikhta hai ki kram matter karta hai aur chhota mint sasta hai.

### Brute force

Har sawaal par mint a ka har coin lo aur agle D trays dekho. Ek sawaal lagbhag n · D steps le sakta hai, bahut slow.

### Optimal

Har mint ke trays ki list rakho aur √n ke aas-paas ek size limit lo. Agar mint a limit se lamba hai to line par ek baar chalo, pichhle D trays me a ke kitne coins hain ye rakho, aur wo number maujooda tray ke mint me jodo. Isse har b ka jawab bhar jaata hai, to table rakh lo. Agar sirf mint b lamba hai to yahi right se left karo. Lambe mints lagbhag √n hi ho sakte hain. Dono chhote hon to do lists ko two pointers se saath chalo jo (i, i + D] ke trays gherte hain.

## Code likho

Input padho, `mintPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mint-pairs-within-few-trays-run]]

Time complexity O((n + q) · √n) hai aur extra space O(n · √n) hai.

Aam galti: har sawaal par dono lists chalna; ek bahut bada mint ho to wahi lamba kaam hazaaron baar hota hai.

**Kuch bade groups ke liye pehle se hisaab rakho aur chhoton ke liye seedha kaam karo.**
