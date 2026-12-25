## Samasya

**Jab caller list na de to function ko har baar nayi list kaise mile?**

```text
Input     Output
3         5
new 5     8
new 8     5 2
put 1 2   5 2
          8
```

Do `new` lines do alag bags banati hain, jinme 5 aur 8 hain. Phir 2 bag 1 mein jaata hai, jo 5 2 ho jaata hai, aur bag 2 mein sirf 8 rehta hai.

## Samasya samjho

- Bag ke saath wali call ko usi list ko badalna hai, copy ko nahi.
- Caller ki di hui khaali list bhi ek bag hai.

> **Note:** starter ka default hi wo trap hai.

## Hal tak pahuncho

### Example 1: bina bag ke do letters

Maan lo header `def add_letter(letter, bag=[])` hai. Letter 3 wali pehli call default list mein append karke wahi return karti hai. Letter 4 wali doosri call ko wahi list milti hai, to wo 3 4 return karti hai, aur pehla bag bhi badal chuka hai. `bag=None` ke saath har call `bag = []` chalati hai aur bags mein 3 aur 4 rehte hain.

**Kyun ye example?** sharing dikhane ke liye kam se kam do calls chahiye.

### Brute force

Di hui bag ko hamesha copy karke copy return kar sakte ho. Sharing chhup jaati hai, par caller ki apni list mein letter kabhi nahi jaata, to har `put` galat hai. Har call par bag ki lambai jitna time bhi lagta hai.

### Optimal

Python default ko ek hi baar banata hai, jab `def` line chalti hai, aur argument na aane par har call mein wahi object deta hai. Number ya string ke liye ye safe hai kyunki wo badalte nahi. List badal sakti hai. Isliye default `None` rakho. Andar `bag is None` ho to nayi list banao. Phir append karke return karo.

## Code likho

Input padho, `add_letter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q^2) hai.

Aam galti: `if not bag:` ya `bag = bag or []` likhna. Caller ka khaali bag bhi false hota hai, to wo chupchaap badal diya jaata hai.

**List, dict ya set ko default mat banao; `None` lo aur andar banao.**
