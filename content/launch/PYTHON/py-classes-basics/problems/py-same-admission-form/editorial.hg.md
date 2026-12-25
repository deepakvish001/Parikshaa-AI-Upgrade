## Samasya

**Do admission forms ko barabar maano jab wo ek hi bachche ke hon.**

```text
Input               Output
3 3                 True False
Asha 5 9000000001   1
Ravi 5 9000000002   False
ASHA 5 9000000003   2
E 1 3
F 3
T 1 1
```

`Asha` aur `ASHA` dono class 5 mein hain, isliye forms 1 aur 3 barabar hain aur form 3 ka pehla match form 1 hai. Tuple form nahi hai. Do forms form 1 ke barabar hain, isliye aakhri line 2 hai.

## Samasya samjho

- Barabari class aur naam dekhti hai, capital letters ki parwah kiye bina.
- Phone number ignore hota hai.
- `count` aur `index` tumhari barabari use karte hain, isliye aur kuch likhna nahi padta.

> **Note:** promotion ke baad jawab badalte hain, kyunki barabari abhi ki class padhti hai.

## Hal tak pahuncho

### Example 1: ek class ka fark

Forms `Neha 6` aur `neha 7` lo. Lower karne par naam milte hain, par 6 aur 7 alag hain, to ye barabar nahi. Pehle wale ko promote karo. Ab dono class 7 mein hain: `==` True deta hai, `!=` False, aur kisi ko bhi gino to 2 aata hai.

**Kyun ye example?** isse dikhta hai ki barabari har comparison par dobara tay hoti hai.

### Brute force

Har form ke saath lower kiye naam aur class ki key rakh kar keys compare kar sakte ho. Rakhi hui key promotion ke baad purani ho jaati hai, agar use update karna yaad na rahe.

### Optimal

`__eq__` ke bina do objects tabhi barabar hain jab wo bilkul ek hi object hon. `__eq__(self, other)` ye rule badal deta hai. Pehle dekho ki `other` ek `Form` hai; nahi to `NotImplemented` return karo, aur Python False jawab deta hai. Warna return karo ki classes barabar hain aur lower kiye naam barabar hain. Python `!=` isi se nikalta hai, aur list methods ise call karte hain.

## Code likho

Ek `Form` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * q) hai aur extra space O(n) hai.

Aam galti: type check ke bina `other.cls` padhna, jo tuple par crash karta hai.

**Barabar ka matlab ek baar batao, Python use har jagah use karta hai.**
