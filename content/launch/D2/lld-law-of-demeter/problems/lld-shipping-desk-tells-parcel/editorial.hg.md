## Samasya

**Faisla desk se nikaalkar us item mein le jao jo baatein jaanta hai.**

```text
Input                           Output
11                              yes
parcel saree pune customs goa   no
close saree                     yes
stick saree                     yes
close saree                     no
send saree                      yes
send saree                      yes
close saree                     goa
send saree                      no
where saree                     2
send saree
moved
```

Pehla `send` `customs` tak haan, wahan khula hone par na, phir band hokar haan. `goa` par route khatam, isliye kul do baar aage badha.

## Samasya samjho

- `moveOn` ek hi call mein faisla karta hai, badhta hai aur jawab deta hai. Bahar koi adhoora kadam nahi dekhta.
- Desk item ko har baar ek hi baar keh sakta hai, kyunki kehna khud gina ja sakta hai, jaise envelope mein.
- Route parcel ka hai, isliye wo apni copy rakhta hai.

> **Note:** Ise "tell, don't ask" kehte hain. Hisse maangkar bahar faisla karne se ek niyam kai jagah phail jaata hai.

## Hal tak pahuncho

### Example 1: hostel se ghar bheji gayi kitaab

Route kochi, customs, surat. Label ke saath band, pehla `sendAll` use customs laata hai. Doosra kuch nahi badhata. `close` ke baad teesra use surat laata hai: kul 2 baar.

**Kyun ye example?** Customs ka niyam `sendAll` mein bhi chalta hai, jabki wahan kisi ne likha nahi.

### Brute force

Desk ke check ki dono copies mein customs ka niyam jodo, aur envelope ke liye ek branch. Agla niyam phir unhi do jagahon par likhna hoga.

### Optimal

`Parcel` sab kuch private rakhta hai aur `moveOn` deta hai. `Desk.send` item ko kehta hai aur haan ko ginta hai. `Desk.sendAll` har naam par `send` call karta hai, isliye kehne ki ek jagah hai aur ginne ki bhi ek.

```text
   Desk ------ tells ------> «interface» Movable
   take, send, sendAll        moveOn(), place()
   moved, where                  ^          ^
                                 |          |
                              Parcel     Envelope
                       route, label,     (the program's)
                       seal, position
                       stickLabel, close, open
```

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a send, O(n) for all hai aur extra space O(n) hai.

Aam galti: Customs ka niyam desk ke `send` mein daalna. Ek ek send par sahi lagta hai, aur `sendAll` se badhe parcel customs se band hi nikal jaate hain.

**Jiske paas baatein hain, faisla bhi wahi kare.**
