## Samasya

**Meters ke wo tukde gino jinke series numbers bina gap ki lagataar ginti banate hain, repeat chalega.**

```text
Input     Output
4         9
3 1 2 2
```

10 tukdon me sirf `3 1` me ek number gayab hai, to 9 complete hain.

## Samasya samjho

- Repeat se lot nahi tootta; sirf gayab number se tootta hai.
- Tukde jagah se gine jate hain, to ek jaisa content kai baar gin sakta hai.
- Akela meter hamesha complete hai.

> **Note:** Repeat ke saath tukde ki lambai kuch nahi batati. Alag values ki ginti chahiye.

## Hal tak pahuncho

### Example 1: run ke andar repeat

6 8 7 7 lo. Right end aakhri meter par ho to chaar starts dekho. largest - smallest - alag values: start 1: 8-6-3 = -1, start 2: 8-7-2 = -1, start 3: 7-7-1 = -1, start 4: -1. Chaaron complete hain. Right end teesre meter par ho to starts -1, -1, -1 dete hain.

**Kyun ye example?** Aakhri meter ek number dohrata hai, aur lambai badhne par bhi har start sahi rehta hai.

### Brute force

Har start se tukda badhao aur set, smallest, largest rakho. Sabse bade size par ye karib 1.25 billion tukde hain.

### Optimal

`d` alag values wali range kam se kam `d - 1` phailti hai, to `largest - smallest - d` kam se kam `-1` hai, aur barabar tabhi jab lot complete ho. `r` ko aage badhao aur har start ki ye value segment tree me rakho. Naya meter apne number ki pichhli copy ke baad wale starts me ise 1 ghatata hai. Do monotonic stacks un starts ke blocks dete hain jinka largest ya smallest badalta hai, aur har block par ek range add lagta hai. Start `r` khud hamesha `-1` hai, to root ka minimum `-1` hai aur root ki count sahi starts ki ginti hai. Abhi tak na pahunchi jagahein 0 par hain aur kabhi nahi ginti. Sirf root padha jata hai, to push down ki zaroorat nahi. Total time O(n log n).

## Code likho

Input padho, `countLots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:count-stretches-of-unbroken-se-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Number repeat hone par har start ki value ghatana. Pichhli copy se baayein wale starts me wo pehle se tha.

**Barabari ke test ko "minimum gino" banao: aisi quantity dhoondo jo usse neeche ja hi na sake.**
