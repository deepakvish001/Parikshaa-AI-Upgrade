## Samasya

**Har tarah ka employee pay mein apna hissa jode, parent ke niyam dohraye bina.**

```text
Input                 Output
7                     3000 + 600 = 3600
employee asha 3000    6000 1200 1500
slip asha             2800 560
manager ravi 6000 3   3360
parts ravi
leave asha 2
parts asha
pay asha
```

Asha ki slip 3000 aur 600 hai. Ravi ki list employee wali list hai jiske ant mein 1500 hai. Do din ki chhutti ke baad Asha ke 2800 aur 560 hain.

## Samasya samjho

- Chhutti ka niyam `Employee` ka hai; kisi child ko wo pata nahi hona chahiye.
- `pay` aur `slip` ko koi child nahi badalta.
- `parts` jo list deta hai wo call karne wale ki hai.

> **Note:** Usi method ka parent wala roop aise call hota hai: `super().parts()`, `super.parts()` ya `Employee::parts()`.

## Hal tak pahuncho

### Example 1: ek director jiska basic 3000 aur team 1 hai

`pay()` `Employee` mein hai aur object ka `parts()` call karta hai. `Director` `Manager` se poochta hai, `Manager` `Employee` se. Jawab lautte hue badhta hai: 3000 600, phir 500, phir 5000. Jod 9100 hai.

**Kyun ye example?** Har class ne ek number joda aur doosron ke baare mein kuch nahi jaana.

### Brute force

Har class sab kuch khud nikaale. Jis din house hissa 25 % hoga, teen classes badalni hongi, aur manager ki chhutti aasani se chhoot jaati hai.

### Optimal

`Employee` pehle do hisse banata hai. Child us method ko call karke apna number jodta hai. `pay` aur `slip` object ka `parts()` padhte hain, isliye har child ke liye sahi hain, us child ke liye bhi jo baad mein koi aur likhe.

```text
                 Employee
          takeLeave, parts
          pay, slip (both read parts)
            ^                ^
            |                |
         Manager         Salesperson
   parts: parent's + team  parts: parent's + sales
            ^
            |
         Director (the program's)
   parts: manager's + car
```

## Code likho

Ek `Employee` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for an employee hai.

Aam galti: Parent ka formula child mein copy karna. Aaj sahi hai, aur jaise hi parent kuch naya seekhe, jaise chhutti, galat ho jaata hai.

**Child agar parent ka kaam aur thoda zyada karta hai, to parent ko call karo aur wo thoda jodo.**
