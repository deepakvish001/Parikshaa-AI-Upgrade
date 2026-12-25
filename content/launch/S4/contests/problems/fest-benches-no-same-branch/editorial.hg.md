## Samasya

**n students ko size k ki sabse kam benches par bithao, ek bench par koi branch do baar nahi.**

```text
Input       Output
5 4         3
2 7 2 7 2   1 1 2 2 3
```

Branch 2 me 3 students hain, to kam se kam 3 benches chahiye. 5 students aur 4 seats ke liye 2 chahiye. Bada number 3 hai, aur 3 benches wali seating maujood hai.

## Samasya samjho

- `branch[i]` sirf ek label hai; matlab bas itna hai ki kin students ka label same hai.
- Har student ke liye input ke kram me ek bench number print karna hai.
- Sabse kam benches wali koi bhi seating chalegi.

> **Note:** Pehle wo ginti dhundho jisse neeche ja hi nahi sakte, phir aisi seating banao jo us tak pahunche.

## Hal tak pahuncho

### Example 1: seats aur branch dono matter karte hain

k = 2 aur branches 5, 5, 6, 7, 8 lo. 5 students hain, to seats ke hisaab se 3 benches, aur branch 5 ke hisaab se 2. To b = 3. Branch se sorted ye benches 1, 2, 3, 1, 2 par jaate hain. Branch 5 ke dono students bench 1 aur 2 par hain.

**Kyun ye example?** Yahan benches ki ginti sabse badi branch nahi, seats tay karti hain.

### Brute force

1 bench, 2 benches, aise try karo aur students ko har mumkin tareeke se rakho. Ye exponential time leta hai, to sirf lagbhag 10 students tak chalta hai.

### Optimal

Do limits todi nahi ja sakti: sabse badi branch ke har student ko alag bench chahiye, aur n students ko kam se kam n / k (upar round) benches. b ko dono me se bada lo. Students ko branch se sort karo, to har branch ek block ban jaati hai, aur unhe benches 1 se b me baari baari baanto. Block me zyada se zyada b students hain, to sab alag benches par jaate hain. Har bench ko zyada se zyada n / b (upar round) milte hain, jo k se bada nahi. To b benches kaafi hain.

## Code likho

Input padho, `seatBenches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-benches-no-same-branch-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: do me se sirf ek limit lagana, ya ek bench poori bhar kar agli shuru karna.

**Pehle lower bound nikaalo, phir baari baari baant kar us tak pahuncho.**
