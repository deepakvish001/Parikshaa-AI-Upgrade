## Samasya

**School ko grade jodne do, `GradePolicy` mein aur koi badlaav kiye bina.**

```text
Input          Output
4              a
grade 80       d
atleast d 33   f
grade 35
grade 20
```

80 par `a` fit hota hai. `d` judne ke baad 35 par wo fit hota hai, aur 20 par koi grade fit nahi hota, isliye jawab `f` hai.

## Samasya samjho

- `Grade` do baatein batata hai: uska naam kya hai aur wo fit hota hai ya nahi.
- Kis order mein poochhna hai, ye policy ka kaam hai, grade ka nahi: sabse naya pehle.
- `f` list ka grade nahi hai. Ye tab ka jawab hai jab list mein koi fit na ho.

> **Note:** Yahi open/closed principle hai: naye grades ke liye khula, class ke andar badlaav ke liye band.

## Hal tak pahuncho

### Example 1: ek class test jisme grace grade hai

36 se 41 ke liye `grace` naam ka `Between` jodo. 38 marks par policy pehle `grace` se poochti hai, aur wo fit hota hai. 45 par wo `grace`, `a` aur `b` se poochti hai, jo fit nahi hote, phir `c` se, jo hota hai.

**Kyun ye example?** Ek naye object ne 38 ka jawab badal diya, aur koi purani line chhuni nahi padi.

### Brute force

Har naye grade ke liye chain ke upar ek aur `if` likho. Ye chalta hai, par class har baar badalti hai, `names` bhi badalna padta hai, aur jo grade program chalte waqt banata hai wo jud nahi sakta.

### Optimal

Aaj ke grades ko teen `AtLeast` object bana do aur unhe usi list mein rakho jisme baad wale aate hain. Phir `gradeOf` sabse naye se sabse purane tak ek loop hai, aur `names` bhi wahi chaal hai. Purane grades ke liye alag raasta nahi hai, isliye dono methods hamesha ek hi baat kehte hain.

```text
        «interface»
           Grade <--------------- GradePolicy
        name, fits        3..*    addGrade, gradeOf, names
         ^      ^
         |      |
     AtLeast  Between (the program's)
```

## Code likho

Ek `GradePolicy` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g) for a question hai aur extra space O(g) hai.

Aam galti: Purane `if` rakhna aur unke bagal mein ek list jodna. Tab grade do jagah tay hota hai, aur dono ke beech ka order galat ho jaata hai.

**Jab agli maang wahi cheez ek aur baar ho, to use list ka object bana do.**
