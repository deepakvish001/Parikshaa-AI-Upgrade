Chalo `sum(4)` chalte waqt stack dekhte hain. `sum(n)` n + sum(n − 1) return karta hai, aur `sum(1)` 1 return karta hai. Global `depth` call shuru hone par 1 badhta hai aur khatam hone par 1 ghatta hai. Visual ka har frame call stack (top aakhir me), top frame ke variables aur ab tak chhapi lines dikhata hai.

Neeche jaate hue 4 frames push hote hain, har ek agle ka intezaar karta hai. Depth 4 par `sum(1)` bina nayi call ke jawab deta hai. Upar aate hue har frame apna n jodta hai: 1, phir 3, 6 aur 10. Jab `main` ko 10 milta hai, depth wapas 0 hai.

Sabse gehra point 4 frames tha, n ke barabar. `sum(10^6)` ko 10^6 frames chahiye hote, lagbhag 100 MB: pakka crash. Loop ko koi extra frame nahi chahiye.
