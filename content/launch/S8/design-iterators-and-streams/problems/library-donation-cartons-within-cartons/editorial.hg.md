## Samasya

**Nested cartons ki kitaabein order me padho, aur current carton ka bacha hua phenkne do.**

```text
Input      Output
3 5        10
2 -2 40    1
2 10 -3    40
1 20       -1
next       0
skip
next
next
has_next
```

Pehle kitaab 10 aati hai. Agli kitaab carton 3 me hai, jo skip hota hai. Phir 40 padhi jaati hai aur daan khatam.

## Samasya samjho

- Carton poora khatam hota hai, tab uske baad wali cheez aati hai.
- `skip` ka matlab wo carton jisme agli kitaab seedhe rakhi hai.
- Khali cartons me kitaab nahi, unhe gino mat.

> **Note:** Har carton zyada se zyada ek baar khulta aur band hota hai.

## Hal tak pahuncho

### Example 1: aage khali carton

Carton 1 me carton 2 aur kitaab 7 hain, carton 2 khali hai. Agli kitaab maango: carton 2 khulta hai, khatam milta hai, band hota hai, aur 7 aa jaati hai.

**Kyun ye example?** Isse dikhta hai ki has_next ko aage badhna padta hai, sirf dher dekhna kaafi nahi.

### Brute force

Saari kitaabein unke bahar ke cartons ke saath list me kholo, aur har skip par list filter karo. Har skip poori list chalta hai, aur gehri nesting me chains bahut badi hoti hain.

### Optimal

Khule cartons ka stack, har ek me position ke saath rakho. Ek helper khatam cartons band karta hai aur andar wale kholta hai jab tak upar wala frame kitaab par na ho. `has_next` wahi helper hai, `next` kitaab padhta hai, aur `skip` frame pop karta hai. Kuch pehle se nahi khulta, isliye carton phenkna ek pop hai.

## Code likho

Ek `CartonReader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-donation-cartons-withi-run]]

Time complexity O(total + q) in all hai aur extra space O(m) hai.

Aam galti: agli kitaab tak pahunche bina skip me pop karna.

**Nested list tabhi kholo jab pahuncho, to use chhodna muft ho jaata hai.**
