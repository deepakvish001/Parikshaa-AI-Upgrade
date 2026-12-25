## Samasya

**Sets A aur B aise do ki saare same aur different niyam poore hon, aur set A papers kam se kam hon.**

```text
Input   Output
5 3 1   3
1 2 1
2 3 0
4 5 1
3 A
```

Students 1, 2 aur 3 jude hain. Student 3 ke paas A hai, to 2 ko A aur 1 ko B. Students 4 aur 5 alag hone chahiye, to unme se exactly ek ko A. Total 3 hai.

## Samasya samjho

- `w` = 1 matlab alag set aur `w` = 0 matlab same set.
- Pehle se diye papers badal nahi sakte, aur wo gine jaate hain.
- Ek bhi group poora na ho sake to -1 print karo.

> **Note:** Ek group ke andar ek student tay karte hi baaki sab tay ho jaate hain.

## Hal tak pahuncho

### Example 1: ek chain jiska sira fixed hai

4 students lo, niyam 1-2 alag, 2-3 same, 3-4 alag. 1 ko side 0 maano, to 2 aur 3 side 1 aur 4 side 0 hai. Har side me 2 students hain. Agar student 4 ke paas pehle se A hai, to side 0 set A hai, jawab 2.

**Kyun ye example?** Yahan dono sides barabar hain, to diya hua paper ye tay karta hai ki kise A mile, ginti nahi badalti.

### Brute force

Saare 2^n tareeke try karo. 40 students bhi bahut zyada hain.

### Optimal

Har group par BFS chalao aur padosi ko side `side XOR w` do. Pehle se range padosi ka side galat ho to niyam takraate hain. Har diya paper batata hai ki do me se kaunsi disha chahiye; do alag maangein bhi takraav hain. Maang ho to us side ke students gino. Na ho to chhoti side gino. Saare groups jodo.

## Code likho

Input padho, `fewestA` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-hall-sets-fewest-of-paper-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: group ke kisi student ke paas paper hone par bhi chhoti side le lena.

**Same ya different niyamon wale group ki sirf do haalatein hoti hain, dono ek saath check karo.**
