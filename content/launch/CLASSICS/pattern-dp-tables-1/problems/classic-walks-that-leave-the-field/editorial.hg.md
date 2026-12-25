## Samasya

**`moves` ya usse kam moves ke wo walks gino jo bakri ko khet se bahar le jaate hain.**

```text
Input       Output
2 3 2 1 1   5
```

Bakri kone me hai, to 2 walks turant bahar jaate hain. Baaki 2 directions aise plots par le jaati hain jahan se 1 aur 2 raaste bahar hain, yaani 3 walks aur.

## Samasya samjho

- Bahar pahunchte hi walk khatam, to wo ek baar gina jaata hai.
- Walk pehle dekhe hue plots par laut sakta hai.
- `moves` ek limit hai: 1 se `moves` tak har lambai ke walks gine jaate hain.

> **Note:** Modulo `1000000007` khet ke andar bhi lo aur jawab me bhi.

## Hal tak pahuncho

### Example 1: ek row wala khet

1 row, 2 columns lo, bakri left plot par aur 3 moves. Kisi bhi plot se 3 directions bahar jaati hain aur 1 doosre plot par. To har move par 3 exits milte hain aur theek 1 walk andar rehta hai. Teen moves se 9 walks bante hain.

**Kyun ye example?** Bakri aage-peeche chal sakti hai. Isse dikhta hai ki khet se lambe walks bhi gine jaate hain.

### Brute force

Har walk ko alag se follow karo. 200 moves me har baar 4 tak choices hain, to ye bahut zyada slow hai.

### Optimal

Same moves ke baad same plot par khade do walks ka future ek jaisa hai. Isliye sirf unki ginti rakho. Bakri ke plot par 1 se shuru karo. Har move ke liye khaali grid banao aur har plot ki ginti 4 directions me bhejo. Target andar hai to wahan jodo, bahar hai to jawab me jodo. Phir nayi grid purani ki jagah le leti hai. Cost lagbhag 2 million chhote additions hai. Agar interviewer chhote khet par arbon moves pooche, to ek move ko matrix likho aur fast matrix power lagao.

## Code likho

Input padho, `countEscapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-walks-that-leave-the-f-run]]

Time complexity O(moves · rows · cols) hai aur extra space O(rows · cols) hai.

Aam galti: ek hi grid ko in place update karna, jisse ek walk ek round me do moves chal leta hai.

**Jab bahut se raaste ek hi state par pahunchte hain, to ginti rakho aur raaste bhool jao.**
