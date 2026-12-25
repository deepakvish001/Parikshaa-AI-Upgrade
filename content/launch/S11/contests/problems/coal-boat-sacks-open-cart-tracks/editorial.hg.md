## Samasya

**Har din ke raaste ke badlav ke baad ghaat wale group ko coal do, aur har workshop ka total batao.**

```text
Input    Output
4 4      23 18 11 1
2 3 5
1 2 10
3 4 1
2 3 7
```

Sample 1 me workshop 1 ko 5, 10, 1 aur 7 milte hain, yaani 23, jabki workshop 4 sirf din 3 par juda hai.

## Samasya samjho

- Badlav gayab raasta bichata hai ya maujood raasta hata deta hai.
- Coal usi din ke badlav ke baad milta hai.
- Total 4 guna 10^13 tak ja sakta hai.

> **Note:** Saare din pehle se pata hain, to har raasta tay intervals me khula hai.

## Hal tak pahuncho

### Example 1: ek chhota group jo judta aur alag hota hai

3 workshops lo. Din 1 par 2-3 bichao aur 8 boriyan, din 2 par 1-2 aur 5, din 3 par 2-3 bahao aur 2. Workshop 1 ko 8, 5, 2 yaani 15. Workshop 2 ko 5 aur 2 yaani 7. Workshop 3 ko sirf 5.

**Kyun ye example?** Workshop 3 ko judne se pehle ke dino ka coal nahi milna chahiye.

### Brute force

Har shaam ghaat se search karo. 30000 workshops aur 40000 dino par ye karib ek billion visits hain.

### Optimal

Har interval ko dino ke segment tree par rakho. Neeche jaate waqt groups size se jodo, path compression ke bina. Leaf par workshop 1 ke root me boriyan jodo. Jodte waqt parent ka tag yaad rakho. Kholte waqt child ke tag me wo jodo jo parent ne is beech paaya.

## Code likho

Input padho, `coalSacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coal-boat-sacks-open-cart-trac-run]]

Time complexity O(q log q log n) hai aur extra space O(n + q log q) hai.

Aam galti: parent ka poora tag child ko de dena, jisme judne se pehle ka coal bhi hai.

**Lazy tag undo jhel leta hai agar jodte waqt uski value yaad rakho.**
