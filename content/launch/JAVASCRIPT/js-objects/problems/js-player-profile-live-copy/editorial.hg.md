## Samasya

**Player ko aise kaise copy karoge ki data uska apna ho aur computed properties computed hi rahein?**

```text
Input      Output
asha       asha 30 30 #asha name,total,innings,label,kit,best bat=2
1 30       asha 80 50 #asha name,total,innings,label,kit,best bat=2
1 bat:2
4
copy 0
bat 1 50
show 0
show 1
```

Sample 1 mein copy ko apna `innings` array milta hai. 50 ka ek aur score judne par uska getter 30 aur 50 jodta hai, jabki original mein sirf 30 hai.

## Samasya samjho

- Getter har baar property padhne par chalta hai, aur `this` wahi object hota hai jis se padha gaya.
- Getter ko padhne se value milti hai; function khud sirf descriptor se milta hai.

> **Note:** `structuredClone` aur JSON se ghuma kar lana, dono getters ko simple value bana dete hain.

## Hal tak pahuncho

### Example 1: score line wala profile

`{ balls: [6, 6], get sum() { return this.balls[0] + this.balls[1]; } }` socho. Iske do descriptors hain: `balls` mein `value` hai, `sum` mein `get`. `balls` ke liye array copy karo, aur `sum` ko usi function se define karo. Copy ki pehli ball 1 karo: uska `sum` 7 deta hai, original ab bhi 12.

**Kyun ye example?** wahi getter function alag jawab deta hai kyunki `this` alag object hai.

### Brute force

Copy ko haath se field by field banao, aur `total`, `best`, `label` dobara likho. Is shape ke liye chalta hai, par har nayi property par code badalna padta hai.

### Optimal

Simple values waise hi lautao. Object ya array ke liye usi kism ka khaali banao aur `Object.getOwnPropertyDescriptors` par order mein chalo. Data descriptor ki `value` ki deep copy banao; getter ya setter wala descriptor waise hi rakho, kyunki function `this` padhta hai. Har ek ko naye object par define karo, isse keys ka order bana rehta hai.

## Code likho

Input padho, `cloneProfile` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * s) hai aur extra space O(p * s) hai.

Aam galti: `Object.entries` par recursion, jo har getter ko chala kar uska jawab copy mein jama deta hai.

**Property ki paribhasha copy karo, sirf aaj ka jawab nahi.**
