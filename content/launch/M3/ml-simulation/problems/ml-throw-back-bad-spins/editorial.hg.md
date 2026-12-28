## Samasya

**Barabar chance wale spins ko weight curve wale spins mein badlo, aur bache hue hisse se curve ke neeche ka area andazo.**

```text
Input             Output
1                 2 0.500000000 5.000000000 1.000000000 1.800000000
4 3 0 2 5
1 0 1
0.1 0.5 0.9 0.6
0.5 0.3 0.8 0.6
```

Chaar mein se do heights curve ke neeche hain, isliye 10 area wale box ka aadha curve ke neeche maana: 5. Asli area 4.67 hai.

## Samasya samjho

- `coef` saade number se shuru hota hai, sabse badi power se nahi.
- Ek bhi spin par curve lid se upar ho to jawab `None` hai.
- `kept` khaali ho sakta hai; tab `rate` aur `total` 0 hain.

> **Note:** Ye kaam kyun karta hai? Points box mein barabar girte hain. Curve ke neeche wale points bhi wahan barabar hain, isliye jahan curve dugni oonchi hai, wahan dugne points hain.

## Hal tak pahuncho

### Example 1: ek dhalaan

$w(x) = x$ lo, 0 se 4 tak, lid 4, aur teen spins: jagah 1, 2, 3, heights 2, 1, 2.8. Weights 1, 2, 3 hain. Pehla wapas jaata hai, do rakhe jaate hain. Rate 2/3, box 16, andaza 10.67; asli area 8 hai.

**Kyun ye example?** Neechi jagah apna spin kho deti hai aur oonchi jagah rakhti hain, dhalaan yahi maangti hai.

### Brute force

Spins par ek loop aur ek `if` sahi hai. Steps utne hi hain jitne arrays mein, par har step dheeme Python mein chalta hai.

### Optimal

Saari jagah nikaalo, phir har jagah ki powers ko `coef` se guna karke row mein jodo, weights mil gaye. Koi weight `lid` se upar ho to ruk jao. Phir `lid * v < weight` ek mask hai: wo jagah chunta hai, aur uska mean hi rate hai.

## Code likho

Input padho, `keep_spins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n) hai.

Aam galti: Lid ko na jaanchna. Code bina error ke chalta hai, par lid se upar wali jagah kam baar aati hain aur kisi ko pata nahi chalta.

**Dheela lid sirf spins barbaad karta hai; neecha lid galat jawab deta hai.**
