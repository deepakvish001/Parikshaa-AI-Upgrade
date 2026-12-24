## Samasya

**Aakhri k calls rakho, i-wi sabse nayi padho aur sabse purani mitao.**

```text
Input     Output
8 3       333
add 111   222
add 222   222
add 333   -1
at 1
add 444
at 3
drop
at 3
```

Log me 111, 222, 333 hain. Call 444, 111 ko bahar karti hai, to teesri sabse nayi 222 hai. Drop use hatata hai, aur phir sirf do calls bachti hain.

## Samasya samjho

- `k` log ki jagah hai aur kabhi nahi badalti.
- `i` sabse nayi call se ginta hai, 1 se shuru.
- `drop` sabse purani call hatata hai.

> **Note:** Poochho ki bhare log me kya ho. Yahan sabse purani jaati hai; doosra design nayi call mana kar sakta hai.

## Hal tak pahuncho

### Example 1: teen jagah wali ring

3 jagah lo aur 10, 20, 30, 40 jodo. Jagah 0, 1, 2 me 10, 20, 30 aate hain. Phir 40 jagah 0 par 10 ke upar likha jaata hai, aur start 1 ho jaata hai. Purani se nayi calls ab 20, 30, 40 hain. Doosri sabse nayi (1 + 3 - 2) % 3 = 2 par hai, jahan 30 hai.

**Kyun ye example?** Ring ghoom chuki hai, to array ka kram calls ka kram nahi hai.

### Brute force

Saadi list rakho aur lambi hone par pehla element hatao. Har removal baaki sab calls khiskata hai, har baar 100000 tak.

### Optimal

Kuch khiskane ki zaroorat nahi. Array, sabse purani call ki jagah `start` aur ginti `held` rakho. Nayi call `(start + held) % k` par jaati hai. Log bhara nahi tha to `held` badhao; warna `start` ek aage karo. Padhne ke liye `start` se `held - i` jagah aage jao. Drop ke liye `start` padho, use aage karo aur `held` ghatao.

## Code likho

Ek `CallLog` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phone-recent-call-log-run]]

Time complexity O(1) for each operation hai aur extra space O(k) hai.

Aam galti: sabse purani call ke upar likhna par `start` aage karna bhool jaana.

**Ring me aage se hatana bas ek index aage karna hai.**
