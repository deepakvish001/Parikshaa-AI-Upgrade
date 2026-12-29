## Samasya

**Ek hi token tab tak do jab tak safe ho, aur agla thoda pehle le lo.**

```text
Input                                                                         Output
1                                                                             {"signins": [0, 705], "tokens": ["t1", "t1", "t2", "t2"]}
{"signins": [{"takes": 5, "expires_in": 600}], "work": [300, 400, 100, 20]}
```

`t1` ko second 540 se renew karna hai. Ledger 5, 305, 705 aur 810 par shuru hote hain, isliye teesre ko `t2` milta hai, aur poori raat ke liye ek aur sign in kaafi hai.

## Samasya samjho

- `expires_in` kitni der ka hisaab hai, ghadi ka time nahi.
- Sign in mein khud time lagta hai, aur tab tak ghadi chalti rehti hai.
- `signins` tumhare sign in ke time dikhata hai, isliye zyada baar sign in karna bhi dikh jaata hai.

> **Note:** Asli program ko 401 jawab bhi sambhalna padta hai, kyunki token time se pehle bhi wapas liya ja sakta hai. Wo is chapter ka agla kadam hai.

## Hal tak pahuncho

### Example 1: 100 second jeene wala token

Sign in 10 par shuru hota hai aur 4 second leta hai. Margin `min(60, 50)`, yaani 50 hai, isliye token 60 tak theek hai. 59 wale ledger ko wahi milta hai; 60 wale ko naya.

**Kyun ye example?** Ye dikhata hai ki call se pehle se ginne par un 4 second se farak nahi padta.

### Brute force

Har ledger se pehle nikalo ki pichhla token kitna purana hai, kitni zindagi bachi hai aur margin kya hai. Sahi hai, par wahi hisaab har ledger ke liye dobara hota hai.

### Optimal

Hisaab ek hi baar karo, jab token aaye, aur sirf wo time yaad rakho jiske baad wo purana hai. Phir har `get()` ek comparison hai. Token na hona aur token purana hona, dono ek hi case hain.

## Code likho

Ek `TokenBox` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per night hai aur extra space O(1) hai.

Aam galti: Hamesha 60 second ka margin. Mahino chalta hai, jab tak koi service 50 second ke token na de, aur program har ledger se pehle sign in karne lage.

**Call se pehle se gino, aur khatam hone se pehle renew karo.**
