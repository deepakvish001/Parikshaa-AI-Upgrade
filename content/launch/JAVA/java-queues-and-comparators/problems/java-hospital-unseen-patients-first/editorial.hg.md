## Samasya

**Jab kuch patients ka aakhri check time hai hi nahi, to unhe order mein kaise rakhein?**

```text
Input                Output
5                    fatima
arrive sunil 2 40    gopal
arrive fatima 4 90
arrive gopal 2 15
call
call
```

Pehle sample mein fatima ka danger 4 hai, wo pehle jaati hai. sunil aur gopal dono ka danger 2 hai, aur minute 15, minute 40 se purana hai.

## Samasya samjho

- Yahan `null` ka matlab "kabhi check nahi hua" hai, jo har minute se purana hai.
- Minute `0` aam value hai aur har `null` ke baad aata hai.

> **Note:** danger bade se chhote jaata hai, baaki keys chhote se bade.

## Hal tak pahuncho

### Example 1: kabhi nahi banaam zero

`omar 1 0`, phir `tara 1 -` jodo. Danger barabar hai. Doosri key minute hai: `nullsFirst` kehta hai ki `null`, 0 se pehle hai, to tara pehle bulaayi jaati hai aur omar uske baad.

**Kyun ye example?** jo solution `null` ki jagah 0 likhta hai use yahan tie dikhta hai aur wo naam se omar chun leta hai.

### Brute force

List rakho aur har call par poori scan karo. 80000 commands par scans milkar karodon steps ho jaate hain.

### Optimal

Chain wale comparator ki `PriorityQueue` poora kaam karti hai. Danger par `comparingInt` lo aur turant reverse karo. Phir do argument wala `thenComparing` use karo: pehla argument key chunta hai, doosra batata hai ki do keys kaise compare hon. Use `Comparator.nullsFirst(Comparator.naturalOrder())` do, jo `null` ko har `Integer` se chhota maanta hai aur do `null` ko barabar, to chain naam par aage badhti hai. Ant mein naam par `thenComparing`. Room khaali ho to `poll` `null` deta hai.

## Code likho

Ek `WaitingRoom` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: sirf `thenComparing(p -> p.checked)` likhne se `null` compare hote hi `NullPointerException` aata hai, aur `null` ko 0 banane se order galat ho jaata hai.

**Gayab value ko bhi order mein apni jagah chahiye, aur `nullsFirst` wo deta hai.**
