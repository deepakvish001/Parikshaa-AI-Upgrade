## Samasya

**Slow lookup ko aise kaise lapetoge ki haal ke answers dobara use hon, size limit aur lifetime ke andar?**

```text
Input     Output
2 10 6    5 1
s a x 5   5 1
g a x     3 2
s a x 3   2
g a x
t 10
g a x
```

Pehli call `lookup` chalati hai aur `5` store karti hai. Server `3` ho jaata hai, par rakha answer fresh hai, isliye doosri call ab bhi `5` kehti hai. Minute 10 par umar `life` ke barabar hai, isliye answer purana ho gaya.

## Samasya samjho

- Line ka doosra number slow calls ginta hai, isliye pata chalta hai ki store use hua ya nahi.
- Umar lookup ke minute se ginti hai, aakhri use se kabhi nahi.
- `-1` return hota hai par store kabhi nahi hota.

> **Note:** umar tay karti hai ki entry ab bhi sahi hai ya nahi, aakhri use tay karta hai ki pehle kaun jaayega.

## Hal tak pahuncho

### Example 1: do ki jagah

Do ki jagah hai. A poocho, phir B, phir A dobara, phir C. A aur B apne lookups se store hote hain. A ka doosra sawaal hit hai, isliye A ab sabse haal mein use hua. C ko jagah chahiye, aur B ka use sabse purana hai, isliye B jaata hai aur A rehta hai.

**Kyun ye example?** jo store sabse pehle daali gayi entry hataata, wo A ko hata deta.

### Brute force

Entries ki list rakho jismein pair, value, save ka minute aur aakhri use ho. Har call par use dhoondho. 1000 entries aur 20000 calls par ye do crore steps hain.

### Optimal

Store ek `Map` hai jo `remember` mein declare hai, isliye sirf returned function us tak pahunchta hai aur har wrapper ka apna hota hai. `Map` keys ko insert ke order mein rakhta hai, isliye key delete karke dobara set karne se wo ant mein chali jaati hai, aur pehli key hamesha sabse purane use wali hoti hai. Dono words ko space se jodo, jo kisi word mein nahi hota. `has` se check karo, kyunki `0` sahi value hai.

## Code likho

Input padho, `remember` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(cap) hai.

Aam galti: key `shelf + title` banana, jisse `a bc` aur `ab c` ek hi entry share karte hain.

**Cache ek vaada hai ki kaunse purane answers dena ab bhi safe hai.**
