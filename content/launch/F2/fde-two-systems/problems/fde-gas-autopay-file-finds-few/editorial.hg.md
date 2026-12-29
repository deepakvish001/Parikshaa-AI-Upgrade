## Samasya

**Bank ki file ki har line ko uske consumer se jodo, chahe wahi number kai tareekon se likha ho.**

## Samasya samjho

File kachra nahi hai. Woh rules par chalti hai, bas woh rules billing software ke nahi hain. Ek phone call se humein saare 5 rules mil gaye. Jo nahi karna hai woh hai andaaza: galat match ek customer ka paisa doosre ko de deta hai.

> **Note:** Clerk jaise rules bataye waise likh lo, phir har rule ko query ka 1 step bana do.

## Hal tak pahuncho

**Dono sides ko 1 common form mein lao, phir `=` se join karo.** Hamari form hai aage ke zeros ke bina number, plus letter: `4471D`.

`4010` aur `410 d` lo. **Kyun ye example?** Agar hum saare zeros hata dein to dono `41D` ban jaate hain, aur 3 consumers ki 1 hi key ho jaati hai. Sirf aage ke zeros ka koi matlab nahi, isliye `LTRIM(x, '0')` sahi hai aur `REPLACE` galat.

Letter ko rehna hai. `GA/04471/D` aur `GA/04471/C` 2 connections hain, aur sirf number par join 1 payment ko do baar dikhata.

## Code likho

Har CTE 1 step karta hai. `CASH DEPOSIT` jaisa text bhi in steps se guzarta hai, par uski key kisi consumer ki key se nahi milti, isliye `LEFT JOIN` NULL deta hai. Doosra tab ulta chalta hai: digits jaanchta hai aur `GA/04471/D` phir se banata hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein 5 mein se 4 lines ko unka consumer mil jaata hai; purani query ko 1 mila tha.

**Time complexity:** `C` consumers aur `L` lines ke liye `O((C + L) log C)`, key par index ke saath.

**Aam galtiyan:** `LIKE '%4471D'`, jo 14471 ko bhi le leta hai; inner join, jo un lines ko chhupa deta hai jinhe koi jagah nahi mili. Wahi lines bank ke liye agla sawaal hain.
