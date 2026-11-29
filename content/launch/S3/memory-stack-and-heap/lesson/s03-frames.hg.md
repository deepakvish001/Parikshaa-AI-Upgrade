Har function call stack ke upar ek **frame** rakhti hai: call ka apna chhota dabba, jisme uske **parameters**, uske **local variables** aur **return address** (caller me kahan se aage chalna hai) hote hain. Call return kare to uska frame hata diya jaata hai. Jo frame aakhir me push hua, wahi pehle pop hota hai. Agar `main` `area(3, 4)` call kare aur `area` `square(4)` call kare, to `square` chalte waqt:

```
top ->  square(x = 4)
        area(w = 3, h = 4)
        main()
```

**Recursion ek hi function ke bahut saare frames hai.** Har call ka apna frame aur `n` ki apni copy hoti hai, isiliye `sum(4)` aur `sum(3)` apni values nahi milate.

Memory ke liye **depth** maayne rakhti hai: ek saath kitne frames khule hain. Recursion laakhon calls karke bhi uthla reh sakta hai, agar har call agla khulne se pehle return ho jaaye. Aisi chain jisme har call agle ka intezaar karti hai, utni hi gehri hai jitni lambi.

To recursion lagbhag **depth × frame size** stack leta hai. Frame chhota hota hai, aksar das se kuch sau bytes, par har local variable ke saath badhta hai, aur local array ke saath bahut zyada.
