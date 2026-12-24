## Samasya

**Register ka k-va sabse chhota weight lautao.**

```text
Input    Output
6        50
50 2 3
30 4 5
70 6 0
20 0 0
40 0 0
60 0 0
4
```

Badhte kram me weights 20, 30, 40, 50, 60, 70 hain, to chautha 50 hai.

## Samasya samjho

- Har entry ke neeche left halka aur right bhaari hai.
- `k = 1` matlab sabse halka packet.
- Entry number se weight ka kuch pata nahi chalta.

> **Note:** Left, entry, right wala walk weights ko badhte kram me dekhta hai, isliye sort nahi karna padta.

## Hal tak pahuncho

### Example 1: ek chhota register

8 ke left me 3 aur right me 12, aur k = 2. 8 push karo, phir 3. 3 pop: ek aur baaki. 8 pop: zero baaki, to jawab 8.

**Kyun ye example?** Isse left taraf se upar wali entry par wapas aana dikhta hai.

### Brute force

Saare weights jama karke sort karo aur k-vi jagah lo. Sahi hai par tree ka kram bekaar chhod deta hai.

### Optimal

Left jaate hue entries push karo. Ek pop karo, k ghatao, aur k 0 ho to uska weight lautao. Warna uske right child par jao aur dohrao. Apna stack patle tree me gehri recursion se bachata hai.

## Code likho

Input padho, `kthWeight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seed-register-kth-lightest-pac-run]]

Time complexity O(h + k), h is the height of the tree hai aur extra space O(h) hai.

Aam galti: neeche jaate hue ginna, jisse ginti upar se hoti hai, sabse halke se nahi.

**Search tree ka inorder hi sorted list hai.**
