**`Teacher` aur `Department` classes likho**: departments ka ek tree, jiske heads aur teachers ek saath kai departments mein kaam kar sakte hain.

`Teacher(name)`: `name()` naam deta hai, aur `hours()` teacher ke hafte ke ghante **saare** departments mein milakar.

`Department(name)` aisa department banata hai jiske upar kuch nahi:

- `open(name)` theek iske neeche naya department banata hai aur use return karta hai. Naam dohra sakte hain, ek hi department ke neeche bhi.
- `path()` sabse upar se is tak ke naam deta hai, `/` se jude hue.
- `setHead(teacher)` teacher ko head banata hai aur purane ki jagah leta hai. Ek teacher kai departments ka head ho sakta hai. Head hone mein koi ghanta nahi lagta.
- `head()` is department ka apna head deta hai. Apna na ho to upar ke sabse paas wale us department ka jiska head hai, ya null (Python mein `None`).
- `engage(teacher, hours)` teacher ko yahan hafte mein `hours` ghante padhane deta hai aur true deta hai. Wo yahan pehle se padhata ho to naye ghante yahan ke purane ghanton ki **jagah** lete hain. Ek teacher ke saare departments mein milakar zyada se zyada `20` ghante ho sakte hain; usse zyada hone lage to false deta hai aur kuch nahi badalta.
- `hours()` yahan aur neeche ke har department mein padhaye jaane wale ghante deta hai.
- `people()` yahan aur neeche ke har department ke apne heads aur teachers ke naam deta hai, har ek **ek baar**, alphabetical kram mein.
- `close()` is department ko aur iske neeche ke har department ko band karta hai. Har ek ka head aur teachers chhoot jaate hain; wo log rehte hain aur unke wo ghante khaali ho jaate hain. Phir har ek naye `Department(name)` jaisa hai: upar kuch nahi, neeche kuch nahi.

Alag teachers ke naam hamesha alag hote hain. Tum apne methods bhi jod sakte ho.

Python mein method ka naam `set_head` hai.
