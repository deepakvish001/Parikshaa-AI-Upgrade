## Samasya

**Teen dishes ke n din ke menu gino jinme chawal lagaataar do din na aaye.**

```text
Input   Output
5       164
```

5 din ke liye dono ginti 44 aur 120 par khatam hoti hain, to 164 menu hain.

## Samasya samjho

- Har din theek ek dish hai.
- Sirf chawal ke baad chawal wala joda mana hai.
- Roti aur poha do alag choices hain.

> **Note:** Agli dish tay karne ke liye sirf menu ki lambai kaafi nahi. Ye bhi pata hona chahiye ki kal chawal tha ya nahi. Yahi extra baat state hai.

## Hal tak pahuncho

### Example 1: teen din

Din 1 par 1 menu chawal wala aur 2 baaki. Din 2 par 2 chawal wale aur 2 · 3 = 6 baaki. Din 3 par 6 chawal wale aur 2 · 8 = 16 baaki, to 22 menu.

**Kyun ye example?** Is walk se dikhta hai ki dono group ek-doosre ko banate hain.

### Brute force

Har menu likho aur gino. Ye lagbhag 3 ki power n hain, to ye sirf bahut chhote n par chalta hai.

### Optimal

Har lambai ke menu ko aakhri dish se baanto. Chawal wala menu aise chhote menu se banta hai jo chawal par khatam nahi hota. Roti ya poha wala kisi bhi chhote menu se banta hai, 2 choices ke saath. Dono ginti din dar din bharo aur aakhir me jodo.

## Code likho

Input padho, `menuPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-mess-menu-no-repeat-ric-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: roti aur poha ko ek hi choice ginna.

**Agar agla kadam pichhli baat par tika hai, to us baat ko state me rakho.**
