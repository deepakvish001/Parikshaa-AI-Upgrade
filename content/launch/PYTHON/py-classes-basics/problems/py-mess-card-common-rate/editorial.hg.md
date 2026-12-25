## Samasya

**Aisa mess card likho jo saare cards ka saanjha rate use kare, jab tak card ka apna rate na ho.**

```text
Input    Output
2 5      40
asha     asha 1 40
ravi     ravi 1 10
E 1
E 2
O 2 10
R 40
B 1
```

Dono students ek ek plate khaate hain. Ravi ko special rate 10 milta hai, phir common rate 40 ho jaata hai. Isliye Asha ka bill 40 hai aur Ravi ka 10.

## Samasya samjho

- Common rate class se badla jaata hai, special rate ek object se.
- Bill abhi ka rate use karta hai, us din ka nahi jab plate khaayi thi.
- Special rate hatane par common rate wapas aa jaata hai.

> **Note:** `0` ka special rate bhi special rate hi hai.

## Hal tak pahuncho

### Example 1: diya aur wapas liya

Ek card banao aur use do plates khilao. Bill 60 hai. `card.rate = 12` chalao: ab card ka apna `rate` hai aur bill 24 hai. `MessCard.rate = 50` chalao: bill 24 hi rehta hai, kyunki card ki apni value pehle milti hai. Card ki value hatao aur bill 100 ho jaata hai.

**Kyun ye example?** isse class attribute ka chhupna aur wapas aana dono dikhte hain.

### Brute force

Common rate ke liye ek variable aur special rates ke liye ek dictionary rakho, aur `if` se chuno. Kaam ho jaata hai, par jo Python attribute dhundte waqt khud karta hai wahi haath se banana padta hai.

### Optimal

Class body mein likha naam class attribute hota hai. Uski ek hi copy hoti hai. `self.rate` padhne par pehle object mein dhunda jaata hai aur phir class mein. `card.rate = x` likhne se sirf us object par attribute banta hai, jo saanjhe wale ko chhupa deta hai. Isliye class ko body mein `rate = 30`, `self` par `name` aur `plates`, aur `self.rate` padhne wala `bill` chahiye.

## Code likho

Ek `MessCard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `__init__` mein `self.rate = 30` likhna. Tab har card ki janm se apni copy hoti hai, aur common rate ka badlav kisi tak nahi pahunchta.

**Saanjhi values class body mein, apni values `self` par.**
