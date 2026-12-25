## Samasya

**Sabse badi shakha batao jo kram niyam maane aur jisme koi number gayab na ho.**

```text
Input    Output
7        3 2
10 2 3
5 4 5
12 6 7
4 0 0
6 0 0
11 0 0
14 0 0
```

Node 2 ki shakha me kram se 4, 5, 6 hain. Baaki badi shakhaon me gap hai.

## Samasya samjho

- Shakha me top ke neeche ka sab kuch hota hai.
- Kram andar ke har joint par sahi ho, sirf top par nahi.
- Akela joint tidy hai.

> **Note:** Gap wali shakha bhi badi tidy shakha ke andar ho sakti hai, kyunki parent gap bhar sakta hai.

## Hal tak pahuncho

### Example 1: parent ne gap bhara

7 ke left me 6 aur right me 8. Har leaf tidy hai. 7 par: left ka max 6 chhota hai, right ka min 8 bada hai, size 3, aur 8 - 6 + 1 bhi 3. To teeno tidy.

**Kyun ye example?** Sirf dono taraf lagataar nahi hain, par poori shakha hai.

### Brute force

Har shakha ko left se right likh kar jaancho. Ek lambi line par karib 450 million steps.

### Optimal

Joints ko upar se list karo, phir list ulti chalo taaki children pehle aayein. Har joint dono taraf ke summary jodta hai: kram flag, size, sabse chhota aur sabse bada. Flag sahi ho aur largest - smallest + 1 size ke barabar ho to tidy.

## Code likho

Input padho, `tidyBranch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-joints-largest-unbroken-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf child shakha me gap hone se parent ko reject karna.

**Baar baar neeche dekhne ki jagah summary upar bhejo.**
