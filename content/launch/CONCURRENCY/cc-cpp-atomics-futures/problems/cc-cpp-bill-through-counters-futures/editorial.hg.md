## Samasya

**Threads ki chain result aur koi bhi failure aakhri tak kaise le jaati hai?**

```text
Input          Output
2              total 125 2
100 2          out 2 2
0 20 0 5
100 3
0 20 1 2 0 5
```

Sample 1 ka doosra bill desk 2 par rukta hai: uska `OutOfStock` desk 3 se guzarta hai, jo `work` call nahi karti.

## Samasya samjho

- Har desk ke paas wait karne ko ek future aur poora karne ko ek promise hai.
- Pehle failure ke baad kaam band, par failure phir bhi pahunchna chahiye.

> **Note:** thread function se bahar nikla exception poora program khatam kar deta hai.

## Hal tak pahuncho

### Example 1: beech mein failure

Teen desks, shuruaat 50. Desk 1 10 jodkar 60 bhejti hai. Desk 2 `runtime_error("E3")` throw karti hai aur use apne promise mein rakhti hai. Desk 3 `get` call karti hai jo wahi error throw karta hai, to `work` call hi nahi hota; uska `catch` wahi error rakhta hai. Reader ko `runtime E3` aur do calls milte hain.

**Kyun ye example?** desk 3 ko pehle wale failure ke liye koi alag code nahi chahiye.

### Brute force

Ek `try` wala ek loop wahi jawab deta hai, par yahan desks threads hain aur exception khud ek thread se doosre mein nahi koodta.

### Optimal

`get` rakhi value deta hai ya rakha exception dobara throw karta hai. `get`, `work` aur `set_value` ek `try` mein rakho. `catch (...)` mein `std::current_exception()` lo, jo usi object ka handle hai, aur `set_exception` se rakho. Type aur fields bache rehte hain, classes ke liye bhi aur saade numbers ke liye bhi.

## Code likho

Input padho, `desk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: `const std::exception&` wale `e` ke saath `make_exception_ptr(e)` likhna, jo sirf base hissa copy karta hai.

**Sab kuch catch karo aur current exception aage do, apni banayi copy nahi.**
