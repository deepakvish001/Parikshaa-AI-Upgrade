## Samasya

**Do bahut lambi copies ke beech edits ki ginti nikalo, agar wo `k` tak hai.**

```text
Input         Output
basmatirice   3
basmtirizes
5
```

`basmatirice` ko `basmtirizes` banane ke liye ek hatana, ek badlav aur ek jodna chahiye, to jawab 3 hai, jo 5 ke andar hai.

## Samasya samjho

- Edit matlab ek badla, juda ya hata letter.
- `k` chhota hai par copies lambi hain.
- Seema se upar `-1` print karo.

> **Note:** Lambaai ka antar `k` se zyada ho to jawab turant `-1` hai.

## Hal tak pahuncho

### Example 1: barabar letters par khisakna

`abcd` aur `abxcd` lo. 0 edits me milan `ab` par khisak kar rukta hai. 1 edit me juda `x` agli diagonal par le jaata hai, phir `cd` ant tak khisakta hai. Jawab 1 hai.

**Kyun ye example?** Zyada kaam muft khisakna hai; round sirf galtiyon par lagta hai.

### Brute force

Saare prefix jodon ki table bharo. Dono taraf 100000 letters par ye 10 billion cells hain.

### Optimal

Same `i − j` wale cells ek diagonal banate hain. Uspar kharcha kabhi ghatta nahi, to har edits ki ginti ke liye sirf sabse door `i` rakho. Naya round pichhle se badlav, hatana aur jodna me best leta hai, phir barabar letters par aage badhta hai. `k` rounds aur karib `2k` diagonals hain, aur har diagonal sirf aage jaati hai.

## Code likho

Input padho, `fixesWithin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seed-register-few-typos-long-run]]

Time complexity O(n · k + k^2) hai aur extra space O(k) hai.

Aam galti: poori table rakhna, ya jagah se jagah milana.

**Jawab chhota ho to kaam ko jawab se index karo, dono lambaaiyon se nahi.**
