## Samasya

**Dictionary se columns rename karke faltu columns kaise hatayein?**

```text
Input                        Output
1                            roll,name,marks
2 2 1                        1 Asha 45
stu_name name                2 Ravi 38
score marks
remark
roll,stu_name,score,remark
1,Asha,45,Good
2,Ravi,38,Fair
```

Do headings office wale naam ban jaati hain, aur remark column phenk diya jaata hai. Rows ki values aur order wahi rehte hain.

## Samasya samjho

- Saare renames ek saath hote hain.
- Drop list rename ke baad wale naamon ki baat karti hai.
- Jo naam hain hi nahi wo dono lists mein ignore hote hain.

> **Note:** do naamon ki adla badli sirf headings ko hilati hai, values ko kabhi nahi.

## Hal tak pahuncho

### Example 1: pehle rename phir drop hone wala column

Table mein `name` aur `sec` hain, pair `sec house` hai aur drop list `house`. Rename se `name` aur `house` bante hain. `house` drop karne par sirf `name` bachta hai. Agar pehle drop karte, to abhi `house` tha hi nahi, aur column bach jaata.

**Kyun ye example?** isse dikhta hai ki dono steps ka order matter karta hai.

### Brute force

Har purane naam ke liye dictionary lookup se nayi heading banao, jo positions drop nahi hoti unhe note karo, aur har row ki sirf wahi positions print karo. Ye ek pass mein chalta hai, par positions haath se sambhalni padti hain.

### Optimal

`df.rename(columns=renames)` saari listed headings ek saath badalta hai aur jo naam nahi milte unhe chhod deta hai, jo bilkul yahi rule hai. Wo nayi table lautata hai. Us par `drop(columns=drops, errors="ignore")` chalao; `errors="ignore"` ke bina gayab naam par error aata hai. Dono calls ko jodne se order sahi rehta hai aur rows par loop nahi chahiye.

## Code likho

Input padho, `tidy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * c) hai aur extra space O(n * c) hai.

Aam galti: `columns=` ke bina `df.rename(renames)` likhna. Tab dictionary row labels par lagti hai, aur koi row label match nahi karta, isliye kuch hota hua dikhta nahi.

**Rename karte waqt axis ka naam lo, aur drop tabhi karo jab naam final ho jaayen.**
