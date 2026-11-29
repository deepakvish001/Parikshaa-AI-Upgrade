Har baar jab function call hota hai, program stack ke upar ek **frame** rakhta hai. Frame function ka apna chhota dabba hai. Isme hota hai:

- **parameters**, copy ke roop me (ya reference ke roop me, agar pass by reference kiya ho);
- **local variables**;
- **return address**: ye call khatam hone par caller me kahan se aage chalna hai.

Jab call return karta hai, uska frame hata diya jaata hai, aur caller ka frame phir upar aa jaata hai. Jo frame sabse aakhir me push hua, wahi sabse pehle pop hota hai. Maan lo `main` `area(3, 4)` call karta hai, aur `area` `square(4)` call karta hai. Jab `square` chal raha hai, stack aisa dikhta hai:

```
top ->  square(x = 4)
        area(w = 3, h = 4)
        main()
```

`square` return kare to uska dabba chala jaata hai. `area` return kare to sirf `main` bachta hai.

**Recursion bas ek hi function ke bahut saare frames hai.** Har call ko apna frame milta hai, `n` ki apni copy ke saath. Isiliye `sum(4)` aur `sum(3)` apni values aapas me nahi milate. Memory ke liye jo number maayne rakhta hai wo **depth** hai: ek saath kitne frames khule hain. Recursion kul milakar laakhon calls kar sakta hai aur phir bhi uthla reh sakta hai, agar har call agla khulne se pehle return ho jaaye. Aisi chain jisme har call agle ka intezaar karti hai, utni hi gehri hoti hai jitni lambi.

To recursion ki stack jagah lagbhag **depth × frame size** hai. Frame size chhota hota hai, aksar das se kuch sau bytes, par har local variable ke saath badhta hai, aur local array ke saath bahut zyada.
