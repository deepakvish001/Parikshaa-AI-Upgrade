## Samasya

**Har operation ke liye pehle wale wo operations gino jinka theatre aur naamon ka set same hai.**

```text
Input                 Output
4                     0 1 0 2
T1 2 asha ravi        2
T1 2 ravi asha
T2 2 asha ravi
T1 3 ravi asha ravi
```

Row 1 aur 2 mein T1 ke wahi do naam hain, to row 2 ne ek dekha hai. Row 3 T2 mein hai aur nayi shuruaat hai. Row 4 mein ek naam dohraya hai par team wahi hai, to usne do dekhe hain.

## Samasya samjho

- Team ek set hai: na order, na repeats.
- Do rows barabar hone mein theatre bhi shamil hai.

> **Note:** barabar teams ki key barabar honi chahiye, baaki ki alag.

## Hal tak pahuncho

### Example 1: ulat palat team

`T5 ali bo` lo aur phir `T5 bo ali bo`. Dono `("T5", frozenset({"ali", "bo"}))` ban jaate hain. Pehla lookup kuch nahi paata aur 1 rakhta hai. Doosra 1 paata hai, wahi batata hai aur 2 rakhta hai.

**Kyun ye example?** doosri row order aur lambai mein alag hai phir bhi barabar hai.

### Brute force

Har row ko pehle wali saari rows se milao, ya pehle wali teams list mein rakh kar usmein gino. 20000 alag teams par ye 20 crore comparisons hain.

### Optimal

Dictionary key ko hash se dhoondti hai, isliye key kabhi badalni nahi chahiye. List aur set badal sakte hain aur mana ho jaate hain. `frozenset` nahi badalta, aur same members wale do frozensets barabar hote hain aur unka hash bhi same. Use theatre ke saath tuple mein rakho, `get` se count padho, phir ek jodo.

## Code likho

Input padho, `team_key` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: naamon ko ek string mein chipka dena, jahan `an` aur `ita`, aur `ani` aur `ta`, ek hi text ban jaate hain.

**Key mein order maayne na rakhe to `frozenset` lo.**
