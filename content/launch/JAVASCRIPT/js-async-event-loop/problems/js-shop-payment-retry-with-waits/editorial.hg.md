## Samasya

**Fail hone wale task ko badhte pauses ke saath dobara kaise call karein aur sahi waqt par kaise rukein?**

```text
Input        Output
2            try 1
4 100 FTOF   sleep 100
3 5 FXO      woke
             try 2
             sleep 200
             woke
             try 3
             ok: paid 3
             try 1
             sleep 5
             woke
             try 2
             failed: error 2
```

Payment ek: attempt 1 reject, pause 100; attempt 2 throw, pause 200; attempt 3 safal. Payment do apne doosre fatal error par ruk jaata hai.

## Samasya samjho

- Reject hona aur turant throw hona dono failure hain.
- Zyada se zyada `tries` calls aur `tries - 1` pauses hote hain.
- Agle `try` se pehle `woke` aana chahiye.

> **Note:** jis error se reject karte ho wo aakhri call ka hota hai, pehli ka nahi.

## Hal tak pahuncho

### Example 1: base 10 ke saath teen tries

Codes `FFF` aur base 10: attempt 1 fail, sleep 10. Attempt 2 fail, sleep 20. Attempt 3 fail, aur wo aakhri hai, isliye bina soye `error 3` throw karo.

**Kyun ye example?** isme doubling aur aakhri pause ka na hona dono dikhte hain.

### Brute force

Ek recursive `retry` likho jo khud ko `tries - 1` aur `2 * base` ke saath call kare. Har call task ko await kare to sahi hai, par attempts ki limit aur pause kai calls mein bikhar jaate hain aur check karna mushkil hota hai.

### Optimal

Attempt numbers par loop chalao. `try` ke andar `return await task()` likho: `await` rejection ko block ke andar rakhta hai, aur seedha throw to waise bhi wahin aata hai. `catch` mein fatal error ya aakhri attempt ho to rethrow karo. Warna `sleep(base * 2 ** (attempt - 1))` await karo aur loop ko ghoomne do.

## Code likho

Input padho, `retry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(tries) hai aur extra space O(1) hai.

Aam galti: `return task()` likhna; pehla rejection seedha caller ke paas chala jaata hai.

**Failure pakadne ke liye uske waqt wahan hona padta hai, isliye try ke andar await karo.**
