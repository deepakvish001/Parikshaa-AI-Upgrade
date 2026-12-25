## Samasya

**Har range me price chuno taaki ghere ke gaps ka sum kam se kam ho.**

```text
Input   Output
5       6
2 4
7 9
3 8
5 6
1 9
```

Stall 2 ko kam se kam 7 chahiye, to wo 7 leta hai. Stall 3 par 7 rehta hai, stall 4 par 6, stall 5 par 6, stall 1 par 4, aur 7 tak wapsi 3 ki hai. Sum 6 hai.

## Samasya samjho

- Ghera band hota hai: aakhri stall pehle se compare hota hai.
- Sirf sum poocha hai, prices nahi.
- Ek stall ho to 0.

> **Note:** Ghere me jis value se shuru karte ho, usi par lautna bhi padta hai.

## Hal tak pahuncho

### Example 1: koi ek common price nahi hai

Ranges 1 se 2, 5 se 6 aur 1 se 2 hain. Sabse bada low end 5 hai. Price 5 se 2 par jaate hain, 2 par rehte hain, aur 5 par lautte hain. Gaps 3, 0 aur 3, yaani 6.

**Kyun ye example?** Yahan chaal list ke beech se shuru hoti hai, stall 1 se nahi.

### Brute force

Pehle stall ka har price try karo aur har stall ke har price ka best sum rakho. Price billion tak hai, to ye chal hi nahi sakta.

### Optimal

Maano L sabse bada low end hai. L se upar ke har price ko L par laane se koi range nahi tootti aur koi gap bada nahi hota. To kisi best answer me saare prices L tak hain, aur low end L wale stall ka price theek L hai. Ab chaal ke dono sire L par fix hain. Aage badhte hue price wahi rakhna free hai aur badlaav tab tak taala ja sakta hai jab tak range majboor na kare, isliye price ko agli range me clamp karo. Aakhir me L tak ka gap jodo.

## Code likho

Input padho, `leastGaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:price-boards-around-mandi-tank-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: stall 1 se uski range ke kisi bhi price se shuru karna. Tab answer us andaaze par tik jaata hai.

**Ghere me pehle aisi jagah dhoondho jiski value muft me fix ho sake.**
