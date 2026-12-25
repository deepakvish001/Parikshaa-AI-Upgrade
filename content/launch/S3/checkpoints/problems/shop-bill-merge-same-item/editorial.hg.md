## Samasya

**Capitals ignore karke har item ki quantity jodo aur positive totals pehli baar type hone ke kram me do.**

```text
Input    Output
5        2
Soap 2   soap 3
pen 3    milk 4
SOAP 1
Pen -3
milk 4
```

Soap aur SOAP milkar 3 hote hain. Pen aur Pen kat kar 0 ho jaate hain. Milk 4 rehta hai.

## Samasya samjho

- Capital letters se naya item nahi banta.
- Negative quantity matlab wapsi.
- Kram naam ke pehli baar aane se tay hota hai.

> **Note:** Filter saari lines padhne ke baad hi karo.

## Hal tak pahuncho

### Example 1: kharid se pehle aayi wapsi

gum -1, ink 2, Gum 3 lo. Gum -1 se shuru hota hai, phir ink 2, phir gum 2 banta hai. Bill me gum 2, ink 2.

**Kyun ye example?** Gum zero se neeche jaata hai par apni pehli jagah rakhta hai.

### Brute force

Har line ke liye items ki list shuru se dhoondho. 45000 alag naam hon to karib ek billion comparisons.

### Optimal

Har naam small karo. Insertion order yaad rakhne wale map me total rakho. C++ me name se list position ka map rakho. Ant me zero se upar wali rows lo.

## Code likho

Input padho, `cleanBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-bill-merge-same-item-run]]

Time complexity O(n) on average hai aur extra space O(n) hai.

Aam galti: keys ko sort karne wala map use karna, jisse bill ka kram badal jaata hai.

**Map waisa chuno jaisa kram print karna hai.**
