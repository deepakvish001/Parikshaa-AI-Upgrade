## Samasya

**Kam se kam protests batao jinse tum chahi hui place par aa jao.**

```text
Input        Output
3 100 10 1   3
150 30
135 20
125 40
```

3 protests par tumhara score 130 hai, aur koi boat usse upar nahi rehti.

## Samasya samjho

- Har protest tumhe wahi `gain` deta hai, chahe kisi bhi boat par ho.
- Boat tabhi matter karti hai jab wo tumhare final score se upar ho.
- Barabar points wali boat aage nahi hai.

> **Note:** Protests ki ginti fix ho jaaye to kis boat par karna hai ye aasaan hai.

## Hal tak pahuncho

### Example 1: do boats ko neeche lana

Score 40, gain 5, place 1, aur boats (52, 10) aur (44, 0) lo. 0 protests par dono upar hain. 1 protest par tumhare 45 hain: pehli boat 42 par aa sakti hai, aur doosri pehle se neeche hai. To ek protest kaafi hai.

**Kyun ye example?** Isse dikhta hai ki tumhara apna gain aisi boat ko bhi paar kar deta hai jise protest karne ki zaroorat nahi.

### Brute force

Har k ke liye saari boats dekho, jo tumhare score tak aa sakti hain unme se k tak neeche lao, aur baaki gino. 50000 boats par ye karib 2.5 billion steps hai.

### Optimal

k fix karo, to tumhara score `X = score + k * gain` hai. `marks > X` wali boats upar hain. Unme se `marks - drops ≤ X` wali neeche aa sakti hain, zyada se zyada k; bache protests kisi bhi aur boat par lag sakte hain aur points phir bhi milte hain. Marks aur `marks - drops` ko sort karo; do binary searches dono ginti de dete hain. Jo pehla k chale wahi jawab hai.

## Code likho

Input padho, `fewestProtests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:protest-your-way-up-regatta-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse strong boats par pehle protest karna. Kuch phir bhi upar rehti hain, to protest se koi nahi hatta.

**Pehle moves ki ginti fix karo; phir choice aksar sirf counting ban jaati hai.**
