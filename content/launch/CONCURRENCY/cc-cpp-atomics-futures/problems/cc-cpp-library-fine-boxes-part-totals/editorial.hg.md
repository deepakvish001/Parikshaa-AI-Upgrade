## Samasya

**Ek line ko `k` fixed hisson mein kaise jodein, sab ek saath chalte hue?**

```text
Input            Output
7 3              3 10 6
4 1 -2 5 5 0 6   total 19
                 helpers 3 together 3
```

Saat slips teen hisson mein kaatne par lengths 3, 2 aur 2 banti hain, isliye sums 3, 10 aur 6 hain, aur teen helpers saath chalte hain.

## Samasya samjho

- Kaatne ka tareeka fixed hai: pehle `n % k` hisse ek slip lambe hain.
- Har hisse ko apna thread milta hai, khaali hisse ko bhi.
- Sums hisson ke order mein lautaye jaate hain, chahe koi bhi helper pehle khatam ho.

> **Note:** future ko yaad rehta hai ki wo kis hisse ka hai, isliye khatam hone ka order maayne nahi rakhta.

## Hal tak pahuncho

### Example 1: das slips aur chaar helpers

Das slips aur chaar helpers par `base` 2 hai aur `extra` 2, isliye hisse positions 0 se 2, 3 se 5, 6 se 7 aur 8 se 9 hain. Chaar tasks bina ruke ek ke baad ek start hote hain. Phir pehle future par `get()` call hota hai, phir doosre par aur aage. Agar chautha hissa pehle khatam ho, to uska result future mein rakha rehta hai jab tak hum maangein.

**Kyun ye example?** ye dikhata hai ki uneven hisse aur der se `get()` hone par bhi sums order mein aate hain.

### Brute force

Ek hi thread mein hisse ek ke baad ek jodo. Sums sahi hain aur cost O(n) hai, par helpers kabhi saath kaam nahi karte, jabki task yahi maangta hai.

### Optimal

Har hisse ke liye ek baar `std::async(std::launch::async, ...)` call karo aur future ko vector mein daalo. Loop ke baad order mein `get()` call karo. Launch policy likhna zaroori hai: uske bina library kaam ko `get()` tak taal sakti hai. Sums `long long` hone chahiye, kyunki badi slips wala hissa `int` ki limit paar kar deta hai.

## Code likho

Input padho, `splitTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(k) hai.

Aam galti: usi loop mein `get()` call karna jo launch karta hai, isse helpers ek queue ban jaate hain.

**Pehle sab launch karo, baad mein results lo.**
