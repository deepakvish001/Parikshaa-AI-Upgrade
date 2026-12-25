## Samasya

**Chitthiyan bags mein kaise jodein ki bani hui kisi chitthi ka address kabhi na badle?**

```text
Input   Output
2 6     3
1 5     -1
1 8     1 2
1 3     0 0 13
2 2 1
3
2 2 1
```

Do ki jagah mein chitthi 5 aur 8 ek bag mein hain aur 3 naya bag kholti hai. 3 hatane se wo bag khali hokar phenk diya jaata hai, to bag 2 padha nahi ja sakta. Bachi do chitthiyon ka sum 13 hai.

## Samasya samjho

- Ant ka sum clerks ke bachaye hue pointers se padha jaata hai.
- `Letter` ki har copy ya move ginti jaati hai, jodi ja rahi chitthi ki bhi.
- Khali bag gina nahi jaata.

> **Note:** naya bag tabhi shuru hota hai jab kisi chitthi ko uski zaroorat ho.

## Hal tak pahuncho

### Example 1: ek bhara hua bag

Room 3 lo. Pehli chitthi bag shuru karke teen jagah reserve karti hai. Doosri aur teesri unhi jagahon mein jaati hain. Chauthi ko bag bhara milta hai, to apni teen jagah wala doosra bag banta hai, aur pehli teen chitthiyan wahin rehti hain.

**Kyun ye example?** doosra bag banne se pehle aur baad mein pehli chitthiyon ke address same hain.

### Brute force

Har chitthi se pehle `reserve(size + 1)` call karo, ya kuch reserve mat karo. Dono mein vector naye block leta hai aur chitthiyan hilata hai. 80000 chitthiyon ke ek bag mein har baar ek jagah badhane se lagbhag teen arab moves hote hain.

### Optimal

Vector apne elements tabhi hilata hai jab naya size capacity se aage jaaye. To bag bante hi ek baar `reserve(room)` call karo, aur usme `room` se zyaada chitthi kabhi mat daalo. `emplace_back(stamp)` chitthi ko uski jagah par hi banata hai, jabki `push_back(Letter(stamp))` ek temporary ko move karta. Bahar wala vector badh sakta hai, par wo poore andar wale vectors ko move karta hai, jo apna block de dete hain aur har chitthi wahin rehti hai. `pop_back` ek chitthi destroy karta hai aur kuch nahi hilata.

## Code likho

Ek `PostOffice` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: saari chitthiyan bina `reserve` ke ek vector mein rakhna aur uske pointers bachana. Agli growth par wo valid nahi rehte.

**Address baantne se pehle reserve karo.**
