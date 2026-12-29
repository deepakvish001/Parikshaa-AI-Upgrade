## Idea

Routing wala inbox faislon ki ek chhoti chain hai, aur **unka kram hi design hai**. Pehle dekha hai? Machine ka hai? Kisi ticket ka hissa hai? Uske baad hi: kaun si team, aur kaun? Har faisla ya to jawab deta hai ya mail ko aage jaane deta hai.

## Kadam-dar-kadam

**1. Dekhi hui ids sabse pehle, aur pehle `await` se pehle note.**

```js
seen.set(mail.id, ticket.ticket);
await sendMail(…);
```

Lines ulti hon to un chand milliseconds me aayi doosri delivery doosra ticket bana deti hai. `Map` jawab bhi rakhta hai, isliye dohraye gaye mail ko wahi number milta hai.

**2. Subject ka number daava hai, saboot nahi.** `[NW-1001]` koi bhi type kar sakta hai. Sirf number kaafi hota to koi anjaan Sunita ke ticket me likh deta, aur agle kadam me koi use wo jawab bhej deta jo Sunita ke liye tha. Isliye sender ko chhote letters me compare karo.

**3. Poore words.** `text.includes("bill")` Mr Billimoria ka leak billing team ko bhej deta hai. Dono taraf `\b` aur flag `i` wala pattern wahi karta hai jo insaan "word wahan hai" se samajhta hai, aur `charged twice` par bhi chalta hai.

**4. Load tab gino jab chahiye.** Har insaan ka counter khulne, band hone aur phir khulne ke baad bhi sahi rehna chahiye. Open tickets ginna ek line hai aur kabhi galat nahi hota. Kuch hazaar tickets par bhi ye kaafi tez hai.

**5. Sabse chhoton me pehla.** Team par kram se chalo aur sirf `<` par badlo, `<=` par kabhi nahi. Tab barabari apne aap pehle naam ko jaati hai.

## Aam galtiyan

- Machine ke mails ka jawab dena. Unki machine hamari ko jawab deti hai, aur subah tak 4,000 tickets ban jaate hain.
- Band tickets bhi ginna: jo tez kaam karta hai use kam se kam kaam milta jaata hai.
- Band ticket jo naya mail nigal jaaye. Customer ne likha "phir se leak hai" aur kisi ne dekha hi nahi.

## Ant me kya bolna hai

Rules ek file me hain, isliye customer unhe hamare bina badal sakta hai. Main pehle din unse 200 purane mails maangta aur un par rules chalata: kitne `front` me girte hain, aur kitne galat team me?

[[code-tabs]]
