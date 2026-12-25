## Samasya

**Kai producers aur consumers ek chhoti queue kaise share karein aur phir saaf tareeke se ruk jaayein?**

```text
Input     Output
2 2 1     1 2 5 7 9
3 5 2 9   0
2 7 1     0
          0
```

Do waiters size 1 ke rack par paanch orders rakhte hain, isliye aksar jagah ka wait karte hain. Do cooks use khali karte hain. Bane orders sorted 1 2 5 7 9 hain, kuch khula nahi aur koi thread chalta nahi.

## Samasya samjho

- Rack bhara ho to `put` rukta hai, aur khali ho to `get` rukta hai.
- `q.join()` tabhi lautta hai jab har daali gayi item ke liye `task_done` ek baar call ho.

> **Note:** stop value har asli order se alag honi chahiye, 0 se bhi.

## Hal tak pahuncho

### Example 1: do cooks, ek waiter

Waiter 3 aur phir -1 daalta hai. Ek cook 3 banata hai. Doosre ko -1 milta hai, call exception deti hai, aur `finally` phir bhi `task_done` karta hai. Waiter join hota hai, phir do stop values jaati hain. Har cook ek leta hai, use done mark karta hai aur laut jaata hai.

**Kyun ye example?** fail hua order aur dono stop values bhi gine gaye, isliye kuch khula nahi raha.

### Brute force

Ek thread bina queue ke saare orders ek ek karke banaye. Dishes wahi banti hain, par waiters aur cooks ab saath kaam nahi karte, aur rack use hi nahi hota.

### Optimal

Cooks aur waiters ko saath start karo, kyunki chhota rack bhar jaata hai agar koi khali na kare. Waiters ko join karo; ab naya order nahi aa sakta. Har cook ke liye ek stop value daalo; queue first in, first out hai, isliye saare orders unse aage hain. Queue aur cooks ko join karo. Har cook `finally` mein `task_done` call karta hai.

## Code likho

Input padho, `serve_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(m + w + cooks) hai.

Aam galti: `if not order` check karna, jo order 0 par bhi rok deta hai; sirf ek stop value bhejna; ya `task_done` sirf order ban jaane par call karna.

**Har consumer ke liye ek stop, har item ke liye ek `task_done`.**
