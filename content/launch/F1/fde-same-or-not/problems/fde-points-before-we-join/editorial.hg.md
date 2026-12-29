## Samasya

**Har customer ke paksh aur khilaaf ki baatein jodo, aur do limits se tay karo ki kaun judega, kiske baare mein poochhna hai aur kaun naya hai.**

```text
Input
1
{"patients": [{"id": "c1", "phone": "9820012345", "name": "asha rao", "born": 1974}, {"id": "c2", "phone": "9820012345", "name": "om patil", "born": 1950}, {"id": "c3", "phone": "9000000001", "name": "lata kale", "born": 1990}], "shop": [{"id": "s1", "phone": "9820012345", "name": "asha rao", "born": 1974}, {"id": "s2", "phone": "9111111111", "name": "lata kale", "born": 1951}], "rules": {"points": {"phone": [50, -10], "name": [30, -5], "born": [20, -5]}, "common": 2, "same_at": 80, "ask_at": 40}}

Output
{"best": 100, "ids": ["s1"], "patient": "c1", "verdict": "same"}
{"best": 40, "ids": ["s1"], "patient": "c2", "verdict": "ask"}
{"best": 15, "ids": [], "patient": "c3", "verdict": "new"}
```

c1 ko s1 ke saath 100 milte hain aur wo jud jaata hai. c2 ka sirf phone milta hai, 40 points, uske baare mein poochhte hain. c3 15 par rehta hai.

## Samasya samjho

- Khaali value par 0 points, alag value par `differ` wale points.
- Jo value bahut zyada customers ke paas hai, uske milne par 0 milta hai, `differ` nahi.
- `same` ke liye upar wali limit par theek ek customer chahiye.

> **Note:** Points aur limits `rules` mein rehne chahiye, code mein nahi. Doctor pehle hafte ke baad unhe badlenge, aur purani lists phir se jaanchna chahenge.

## Hal tak pahuncho

### Example 1: limit se upar do bhai

Limits 60 aur 30 hain. Ek customer ko 80 milte hain, doosre ko 90. Bada wala sahi lagta hai, par dono 60 se upar hain, isliye dono insaan ke paas jaate hain, 90 pehle.

**Kyun ye example?** Das points ka fark sirf ek city ho sakti hai jo ek card mein nahi hai.

### Brute force

Har customer aur har field ke liye poori list dekho aur gino ki value kis kis ke paas hai. 100 customers aur 6 fields par ek patient ke liye 60,000 baar dekhna padta hai.

### Optimal

Har field ki har value ke customers ek baar gino. Phir har customer ke liye ek chhota jod chahiye. Scores shop ke kram se rakho, pehle dekho kitne `same_at` tak pahunche, phir `ask_at` se upar wale. Score par stable sort barabar walon ka kram bachata hai.

## Code likho

Input padho, `score_patient` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s f + s log s) per patient hai aur extra space O(s f) hai.

Aam galti: Khaali jagah par minus points dena. Camp sheet ki har row mein kuch khaali hota hai, isliye koi limit tak nahi pahunchta aur saare patients naye customer ban jaate hain.

**Do limits se teen jawab bante hain, aur beech wala jawab hi logon ka bharosa jeetta hai.**
