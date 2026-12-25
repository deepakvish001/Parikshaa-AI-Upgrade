## Samasya

**`m` pakke pass aise baanto ki class rates ka average sabse bada ho.**

```text
Input   Output
3 4     0.866667
0 1
4 5
2 2
```

Pehli class ki badhat uske chaar toppers par 0.5, 0.17, 0.08 aur 0.05 hai. Har ek doosri class ke 0.03 se badi hai, to chaaron pehli class me jaate hain.

## Samasya samjho

- `p` aur `t` ek class ke pass hone wale aur total students hain.
- Ek topper ek class ke dono numbers me 1 jodta hai.
- Jawab `n` rates ka seedha average hai, total pass bata total students nahi.

> **Note:** Kisi class ki badhat har naye topper ke saath chhoti hoti jaati hai. Isliye abhi ki sabse badi badhat lena safe hai.

## Hal tak pahuncho

### Example 1: ek badi kamzor class aur ek chhoti class

Classes 100 me se 0 aur 2 me se 1 lo, aur 2 toppers. Badi class karib 0.01 badhti hai. Chhoti class pehle 0.17, phir 0.08 badhti hai. Dono toppers chhoti class me jaate hain, jabki uska rate zyada hai.

**Kyun ye example?** Isse dikhta hai ki sabse kam rate wali class chunna sahi nahi. Class ka size tay karta hai ki ek student ka kitna asar hoga.

### Brute force

Toppers ka har batwara dekho, classes aur use hue toppers ki table se. Cost karib n guna m ka square hai, jo 50000 classes par namumkin hai.

### Optimal

Class (p, t) ki badhat (t-p) / (t(t+1)) hai, aur class badi hone par ye sirf ghatti hai. To poori duniya ki sabse badi m badhatein ek ek karke top se li ja sakti hain. Badhaton ka max-heap rakho. Top class lo, p aur t me ek jodo, aur nayi badhat ke saath wapas daalo. Yahan do alag badhatein `double` me bhi alag rehti hain, to unhe compare karna safe hai.

## Code likho

Input padho, `bestAverage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-extra-toppers-best-ave-run]]

Time complexity O((n + m) log n) hai aur extra space O(n) hai.

Aam galti: class ko nayi badhat ke saath wapas daalna bhool jaana, ya class 46340 se badi hone ke baad t(t+1) ko 32-bit integer me nikaalna.

**Jab har agla unit pichhle se kam fayda de, to heap se hamesha sabse bada fayda uthao.**
