Maths me aap 20 ≤ temp ≤ 30 likhte ho. **Code me `&&` se judi do comparisons likhni padti hain:**

```text
20 <= temp && temp <= 30
```

`20 <= temp <= 30` likhna jaal hai:

- **C++** me ye compile hota hai, par iska matlab `(20 <= temp) <= 30` hai. Pehla hissa `true` ya `false` deta hai, jise C++ 1 ya 0 maanta hai, aur 1 ya 0 hamesha `<= 30` hai. Isliye condition **hamesha sach** hai, 99 ke liye bhi.
- **Java** me ye compile error hai, kyunki `boolean` ko number se nahi milaa sakte.

Range ke bahar, andar ka NOT hai: `temp < 20 || temp > 30`. Udaharan 3 31 ke liye `Not pleasant` chhaapta hai. Range ko dono siron (20 aur 30), har sire ke thik bahar (19 aur 31) aur beech ki ek value se test karo.
