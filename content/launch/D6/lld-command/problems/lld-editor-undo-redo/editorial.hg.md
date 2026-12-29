## Samasya

**Aise edits banao jo khud ko wapas le sakein, aur ek editor jo unhe kram mein rakhe.**

```text
Input              Output
8                  yes
insert 0 namaste   yes
insert 7 ji        namaste white
erase 0 2          yes
undo               namasteji white
undo
show
redo
show
```

Do undo pehle erase ko, phir doosre insert ko wapas lete hain. Redo us insert ko phir chalata hai.

## Samasya samjho

- `insert` ka jawab asli jagah hai, aur `remove` ka jawab hataya hua text. Undo ko bas yahi chahiye.
- Undo sabse nayi command pehle leta hai, isliye har command ko page waisa hi milta hai jaisa usne chhoda tha.
- Naya edit naya raasta shuru karta hai, isliye redo ke intezaar wali commands khatam.

> **Note:** Ye do method wala Command pattern hai: jo object kaam karta hai, wahi use undo karna bhi jaanta hai.

## Hal tak pahuncho

### Example 1: birthday card

Page par "happy" hai. "day" ko 30 par insert karo: wo 5 par jaata hai, aur command 5 yaad rakhti hai. 0 se 2 erase karo: command "ha" rakhti hai aur page par "ppyday" hai. Undo "ha" ko 0 par wapas rakhta hai. Phir undo 5 se 3 letters hataata hai, aur "happy" bachta hai.

**Kyun ye example?** Position 30 kabhi thi hi nahi, isliye sirf wapas mili jagah kaam aati hai.

### Brute force

Har edit se pehle poora text copy karo. Hazaaron letters ke page par har chhota edit ek poori copy maangta hai, aur jo command kuch aur badalti hai, jaise rang, wo wapas nahi aata.

### Optimal

Har command `run` mein apni chhoti si yaad rakhti hai aur `undo` mein use karti hai. Editor do lists rakhta hai aur commands ko ek se doosri mein le jaata hai; andar kabhi nahi dekhta. Isiliye wo `Paint` ko bhi undo kar sakta hai, jise usne kabhi dekha nahi. Limit matlab pehli list ka purana sira kaatna.

```text
   Editor ----- done, undone -----> «interface» Command
   run, undo, redo         0..*     run(page), undo(page)
      |                               ^      ^       ^
      |                               |      |       |
      v                            Insert  Erase   Paint
     Page <--------------------------+------+    (the program's)
   insert, remove, text
```

## Code likho

Ek `Editor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for each edit, n letters on the page hai aur extra space O(limit) commands hai.

Aam galti: Undo ka kaam editor se karwana, har kism ke `if` se ya text ki copies se. Dono tab tak chalte hain jab tak koi command aisi cheez na badle jo editor nahi jaanta.

**Jisne badla hai, wahi use sabse achha wapas le sakta hai.**
