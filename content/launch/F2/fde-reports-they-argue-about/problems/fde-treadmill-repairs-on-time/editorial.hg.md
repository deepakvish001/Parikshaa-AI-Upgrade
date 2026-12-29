## Samasya

**Har repair ticket ke liye firm ke working hours ke andar ke minutes gino, aur batao ki vaada nibhaya gaya ya nahi.**

## Samasya samjho

Managers deewar par tange calendar ke din ginte hain. Firm apne ghante ginti hai, aur aisi reports aksar woh tickets chhod deti hain jo abhi khuli hain. Percentage se yeh jhagda nahi sulajhta. List se sulajhta hai: koi bhi 1 ticket uthakar calendar se jaanch sakta hai.

> **Note:** Khuli ticket ka matlab "abhi kuch nahi keh sakte" nahi hota. Agar uske minutes vaade se upar ja chuke hain to woh aaj hi missed hai, us din nahi jab koi use repair karega.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 ki ticket 2 Friday ko 16:00 par report hui aur Monday ko 12:00 par repair hui. Calendar par yeh 68 ghante hain. Working time me Friday ke 120 minutes, Saturday ke 210, Sunday ke 0 aur Monday ke 150 hain: 480, yaani 240 ke vaade ka double.

Steps:

1. Recursive CTE se woh din list karo jinhe ticket chhooti hai.
2. Har din ko `work_hours` ki uski rows se join karo; holidays nikal jaate hain.
3. Har shift ko ticket tak kaato: baad wali shuruaat, pehle wala ant. Ant agar shuruaat ke baad nahi hai to kuch nahi bacha.
4. Minutes jodo, aur jin tickets ka kuch nahi bana unhe wapas lao.
5. Vaade se compare karo.

Times ek hi fixed form ka text hain, isliye `MIN`, `MAX` aur `>` bina kisi conversion ke sahi order dete hain.

## Code likho

Lunch ke liye alag rule nahi chahiye: woh table ki 2 rows ke beech ki khaali jagah hai.

[[code-tabs]]

Doosra approach shifts ek hi baar banata hai aur overlap par join karta hai. Jab ek hi hafte me bahut tickets hon to woh chhota padta hai.

## Jaancho aur seekho

Sirf Sunday wali ticket, theek 240 minutes, holiday, aur lunch me aayi report test karo. **Time complexity:** kul `D` ticket days ke liye `O(D)`, aur sorting.
