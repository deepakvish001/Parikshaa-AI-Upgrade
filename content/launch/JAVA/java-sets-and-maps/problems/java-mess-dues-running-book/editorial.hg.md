## Samasya

**Book har student ka due kaise rakhe, sirf khule dues gine, aur do dues sahi se compare kare?**

```text
Input          Output
5              60 1
eat asha 60    60 2
eat om 60      100 2
eat asha 40    0 1
pay om 60      false 1
same asha om
```

asha ko 60 aur phir 40 aur, to 100. om 60 se 0 par aata hai aur khuli list se nikal jaata hai. 100 aur 0 barabar nahi hain.

## Samasya samjho

- Due positive ya negative ho sakta hai; sirf zero band hai.
- Jo naam nahi hai aur jo band ho chuka, dono ka matlab `0` hai.
- `open` naam ginta hai, commands nahi.

> **Note:** naye naam ki payment negative due kholti hai.

## Hal tak pahuncho

### Example 1: advance paisa khatam

kiran khane se pehle 200 deta hai: key nayi hai, to `merge` -200 rakhta hai aur ek due khula hai. kiran 150 ka khata hai: function -200 aur 150 dekhta hai aur -50 rakhta hai. kiran 50 ka khata hai: sum 0 hai, function `null` deta hai, key gayab ho jaati hai aur koi due khula nahi.

**Kyun ye example?** isme negative due bhi dikhta hai aur zero par key ka map se hatna bhi.

### Brute force

Saari entries ek list mein rakho aur har baar us naam ki entries jodo. 20000 commands par lagbhag 200000000 entries padhni padti hain, aur khule naam ginna aur bhi dheema hai.

### Optimal

`HashMap<String, Integer>` mein har naam ka ek total rakho. `merge(name, amount, f)` naam na ho to amount daal deta hai, warna purani value ki jagah `f(old, amount)` rakhta hai. Sum zero ho to `f` se `null` return karao; map key hata deta hai, isliye `size` hi khule dues ki ginti hai. Payment wahi call hai negative amount ke saath. `getOrDefault` na mile naam ke liye `0` deta hai. `sameDue` mein `==` se pehle dono values ko `int` banao.

## Code likho

Ek `DuesBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `dues.get(a) == dues.get(b)` likhna; ye `Integer` objects hain, aur 127 se upar do barabar numbers aam taur par do alag objects hote hain.

**`merge` ek hi call mein total badalta hai, aur `Integer` objects par `==` numbers compare nahi karta.**
