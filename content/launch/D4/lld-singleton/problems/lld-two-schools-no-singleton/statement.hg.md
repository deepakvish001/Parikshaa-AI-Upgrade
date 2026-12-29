**Ek school ke office program ko aise badlo ki usme kai schools ek saath chal sakein.**

Jo code mila hai wo ek school ke liye chalta hai. Uske `Admissions`, `FeeDesk` aur `Report` akeli `Book` ko `Book.getInstance()` se laate hain. Ab har school ko apni book chahiye, jo us school ke saare desk baantein. Constructors pehle se book lete hain, par abhi koi use istemal nahi karta.

- `Admissions(book, fee)`: `admit(name)` roll number return karta hai aur student ke dues mein `fee` daalta hai. Har school mein roll `1`, `2`, `3`, … hote hain aur dobara kabhi istemal nahi hote. Naam abhi school mein ho to `0` return hota hai aur kuch nahi badalta.
- `FeeDesk(book)`: `pay(name, amount)` dues kam karta hai aur receipt number return karta hai; ye bhi `1`, `2`, `3`, … **poore school mein** chalte hain, chahe koi bhi desk likhe. Student na ho ya uske dues `amount` se kam hon to `0` return hota hai aur kuch nahi badalta. `taken()` is desk object ka liya hua paisa hai.
- `Report(book)`: `owing()` un naamon ko deta hai jinke dues baaki hain, admission ke kram mein; `totalDue()` unka jod.
- `School(fee)` sabko jodta hai: `book()`, `admissions()`, `report()`, aur `feeDesk(number)`, jo ek number ke liye wahi desk object return karta hai.
- Naya: `School` par `transfer(name, other)` student ko `other` school mein bhejta hai. Wo yahan se jaata hai aur wahan kisi bhi naye student ki tarah admit hota hai, us school ki fee ke saath. Uska naya roll return hota hai. `0` return hota hai aur **dono school waise hi rehte hain**, agar wo yahan nahi hai, yahan dues baaki hain, ya `other` mein wo naam hai (yaani tab bhi jab `other` yahi school ho).

Program apne desk bhi banata hai: `new FeeDesk(school.book())`. `Book` ko tum jaise chaaho badal sakte ho.

Python mein: `total_due`, `fee_desk`.
