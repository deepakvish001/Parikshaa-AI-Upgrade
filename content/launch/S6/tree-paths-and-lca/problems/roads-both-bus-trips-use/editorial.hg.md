## Samasya

**Dono bus raaston wali sadkein gino.**

```text
Input               Output
9                   3
1 2 3 4 5 6 7 8 9
8 3 9 6
```

Sample 1 me dono buses stand 4 se top tak chadhti hain aur stand 3 tak utarti hain. Us hisse me 3 sadkein hain: 4-2, 2-1 aur 1-3. Har trip ki pehli aur aakhri sadak alag hai.

## Samasya samjho

- Sadak ek stand aur uske parent ke beech ka link hai.
- Top ko chhodkar har stand ke upar ek sadak hai, to stand se sadak ka naam ban sakta hai.
- Stand par milna sadak share karna nahi hai.

> **Note:** Tree me do raaston ka saajha hissa ek lagataar tukda hota hai, par ginne ke liye uske sire dhoondhne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: sirf cross karna

`1 2 3 4 5 6 7`, trips 4 se 3 aur 5 se 1 lo. Pehla raasta 4, 2 aur 3 ke upar wali sadkein leta hai. Doosra 5 aur 2 ke upar wali. Sirf 2 ke upar wali sadak dono me hai, to jawab 1.

**Kyun ye example?** Stands 2 aur 1 dono raaston par hain, do stand par ek sadak.

### Brute force

Har sadak ko dono raaston se milao, har check ke liye dobara chadhkar. Lambi line me karib 10^8 steps.

### Optimal

`x` se `y` ke raaste ke liye dono upar wali lists likho aur top ki taraf wale saajhe stands hata do. Jo bacha wo theek us raaste ki sadkon ke neeche wale sire hain. Dono trips ke liye ye karo, ek ko set me daalo, aur doosre ke kitne usme hain gino. Sab linear hai.

## Code likho

Input padho, `sharedRoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roads-both-bus-trips-use-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saajhe stands ginna. Sirf cross karne wale raaste 0 ki jagah 1 dete hain.

**Har edge ko uske child ka naam do to raasta ek simple set ban jaata hai.**
