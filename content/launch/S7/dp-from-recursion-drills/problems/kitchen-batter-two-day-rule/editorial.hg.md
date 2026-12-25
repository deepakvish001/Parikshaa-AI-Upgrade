## Samasya

**Din n ke batter ke cups modulo 1000000007 me batao.**

```text
Input       Output
6 2 3 2 1   111
```

Pehle do din 2 aur 3 hain. Har naya din pichhle din ka do guna plus usse pehle wale din ka ek guna hai: 8, 19, 46, 111.

## Samasya samjho

- `a` aur `b` do shuruati din hain, yaani base cases.
- `p` pichhle din ka weight hai aur `q` do din pehle wale ka.
- Sirf modulo 1000000007 wala remainder print hota hai.

> **Note:** State: din number. Transition: p × f(day−1) + q × f(day−2). Base cases: f(1) = a, f(2) = b.

## Hal tak pahuncho

### Example 1: paanch din ka chhota plan

a = 1, b = 4, p = 1 aur q = 3 lo. Din 3 hai 4 + 3 × 1 = 7. Din 4 hai 7 + 3 × 4 = 19. Din 5 hai 19 + 3 × 7 = 40.

**Kyun ye example?** Dono weights alag hain, to unhe ulta lagane par turant doosra number aata hai.

### Brute force

Rule ko recursion ki tarah likho. Har call do aur calls banati hai, aur ek hi din baar baar solve hota hai. Din 40 par hi karodon calls lag jaati hain, aur n 100000 tak ho sakta hai. Memo array repeat rok deta hai, par gehri recursion se stack phir bhi bhar sakta hai.

### Optimal

Memo 1, 2, 3 ke kram me bharta hai, to use seedha loop me likho. Naya din sirf pichhle do din padhta hai, isliye poori table do variables me simat jaati hai. Numbers chhote rakhne ke liye har step ke baad remainder lo.

## Code likho

Input padho, `batterCups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kitchen-batter-two-day-rule-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: remainder sirf aakhir me lena. C++ aur Java me numbers usse bahut pehle overflow ho jaate hain.

**Jab state sirf pichhli do states padhe, to sirf wahi do rakho.**
