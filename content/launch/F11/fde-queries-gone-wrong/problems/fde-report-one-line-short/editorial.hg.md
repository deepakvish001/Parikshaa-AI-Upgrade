## Samasya

**Sheet ko har khuli branch aur har band ki 1 line do, tab bhi jab usme number 0 ho.**

## Samasya samjho

Imran ki 2 baatein aadha case suljha deti hain. "Har kuch hafte mein": yaani data par depend karta hai. "Kabhi ek hi jagah nahi": yaani koi branch kharab nahi hai. Line tab gayab hoti hai jab kisi branch ki ek band mein **koi** book nahi hoti. Library ke liye yeh achhi khabar hai, aur sheet isse toot jaati hai.

`GROUP BY` rows se groups banata hai. Jahan group mein koi row nahi aati, wahan 0 wala group nahi hota, group hi nahi hota.

> **Note:** Insaan gayab line ko "wahan kuch nahi" padh leta hai. Jagah dekh kar paste karne wala program nahi padhta. Poocho ki tumhari report kaun padhta hai, ya kya.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein har branch ki books 4 mein se sirf 2 bands mein hain, isliye aadhi lines gayab hain.

Books nahi bata sakti ki kaunsi lines hoti hain. 2 aur tables bata sakti hain: branches aur bands. `CROSS JOIN` har branch ko har band se milata hai, aur wahi khaali sheet hai. Phir `LEFT JOIN` se counts us par rakhe jaate hain, aur `COALESCE` zeros likhta hai.

2 traps bache hain. Grid par `COUNT(*)` khaali line ke liye 1 deta hai, kyunki line khud ek row hai. Aur `ret_on IS NULL` ko join se **pehle** check karna hai: warna jis band ki saari books wapas aa gayi uski line phir kho jaayegi.

## Code likho

Pehla tab pehle ginta hai. Doosra books ko grid se jodta hai.

[[code-tabs]]

## Jaancho aur seekho

Bina late book wali branch, band ho chuki branch, aur aisa band try karo jiski saari books wapas aa gayi. Lines ki ginti khuli branches guna bands honi chahiye: har baar check karo.

**Time complexity:** `N` books aur `K` bands ke liye `O(N · K)`, upar se grid.
