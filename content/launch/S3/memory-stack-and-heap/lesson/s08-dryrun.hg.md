Chalo `sum(4)` chalte waqt stack dekhte hain. `sum(n)` n + sum(n − 1) return karta hai, aur `sum(1)` 1 return karta hai. Ek global counter `depth` call shuru hone par 1 badhta hai aur khatam hone par 1 ghatta hai, to wo hamesha khule `sum` frames ki ginti ke barabar rehta hai. Visual ka har frame call stack (top aakhir me), top frame ke variables, aur ab tak chhapi lines dikhata hai.

Neeche jaate hue 4 frames push hote hain: `sum(4)`, `sum(3)`, `sum(2)`, `sum(1)`. Har ek apne upar wali call ka intezaar karta hai. Depth 4 par `sum(1)` bina nayi call ke jawab de sakta hai, to stack chhota hone lagta hai. Upar aate hue har frame wapas mile jawab me apna n jodta hai: 1, phir 3, phir 6, phir 10. Jab `main` ko 10 milta hai, depth wapas 0 ho jaati hai.

Sabse gehra point 4 frames tha, n ke barabar. `sum(10^6)` ke liye ye 10^6 frames hota, har frame 100 bytes ka maano to lagbhag 100 MB: pakka crash. Seedha loop bina extra frames ke wahi jawab deta hai.
