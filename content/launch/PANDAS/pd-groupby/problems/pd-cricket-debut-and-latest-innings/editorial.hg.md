## Samasya

**Har player ke liye, uski sabse purani row aur sabse nayi row mein kitne runs the?**

```text
Input                   Output
1                       Meena 7 7
4                       Ravi 15 40
Ravi 05-03-2025 12 40
Meena 01-04-2025 20 7
Ravi 20-01-2025 3 15
Ravi 11-02-2025 8 90
```

Date se sort karne par Ravi ki rows 20 January, 11 February aur 5 March hain, to first 15 aur last 40. Meena ki ek row se dono jagah 7.

## Samasya samjho

- Input ka order time ke baare mein kuch nahi batata.
- Ek hi date ki do rows `match_no` se order hoti hain.
- Missing `runs` bhi asli answer hai: us row mein player ne bat nahi kiya.

> **Note:** text mein `02-05-2025` pehle aata hai `28-04-2025` se, jabki 28 April pehle hai.

## Hal tak pahuncho

### Example 1: ek din mein do match

Sonu ne ek hi din match 41 aur match 40 khele, runs 3 aur kuch nahi (`NA`). Date aur `match_no` se sort karne par match 40 pehle aata hai. To `first` `NA` hai aur `last` 3. `first()` lagate to wo `NA` ko chhod kar galat 3 batata.

**Kyun ye example?** isme tie rule aur missing value wala rule dono lagte hain.

### Brute force

Har player ke liye saari rows dekho aur date aur match number ka sabse chhota aur sabse bada pair yaad rakho. Sahi hai, par zyada players hon to poori table baar baar padhni padti hai.

### Optimal

`to_datetime` aur fixed format se asli date banao. Ek baar date aur `match_no` se sort karo. Sorted table mein har player group ki pehli row sabse purani hai aur aakhri row sabse nayi, to `head(1)` aur `tail(1)` unhe poori row ki tarah uthate hain. Dono `runs` columns ko player ke naam par milakar rakho aur naam se sort karo. Kharcha sirf sort ka hai.

## Code likho

Input padho, `first_and_last` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: group par `first()` aur `last()` lagana: ye pehli aur aakhri maujood value dete hain, jo kisi aur row ki ho sakti hai.

**Pehle sort karo, aur jab missing ko missing rehna ho to value nahi, row uthao.**
