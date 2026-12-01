`string-patterns` me tumne letters gine, shabd ulte kiye aur ek baar me 1 shabd ke palindromes jaanche. Interviews wahi tools lekar mushkil sawaal poochhte hain. Ye chapter 5 patterns sikhata hai jo baar-baar aate hain.

| sawaal | pattern | time |
|---|---|---|
| kaunse shabd ek doosre ke anagrams hain? | har shabd ki 1 key: sorted copy, ya 26 letter counts | O(n · L log L) ya O(n · L) |
| strings ki list ko 1 string me kaise bhejun? | length prefix: `4#chai` | O(total length) |
| is text me kaunsa number hai, aur kya wo fit hota hai? | digit-digit parse karo, tootne se pehle limit jaancho | O(length) |
| string ke andar sabse lamba palindrome kya hai? | 2n - 1 centres me se har ek se phailao | O(n²) |
| kya main doosri copy ke bina string badal sakta hoon? | ek read pointer aur ek write pointer | O(n), O(1) extra |

Yahan n string ki length hai, aur L 1 shabd ki length.

Ye paheliyan nahi hain. Phone ka keyboard ek jaise letters wale shabdon ko group karke sudhaar suggest karta hai. Billing app item names ki list server ko 1 message me bhejta hai, aur item name me koi bhi character ho sakta hai. Ek form text box se "-42" padhta hai aur use galat number store karne ki jagah "99999999999" ko mana karna padta hai. DNA tool mirror patterns dhoondhta hai. Text editor lambi file ki copy banaye bina extra spaces hata deta hai.

Har pattern me ek jaal bhi hai. Kamzor key un shabdon ko jod deti hai jo anagrams nahi hain. Saada separator tab tootta hai jab data me wahi separator ho. 32-bit number chupchaap wrap ho jaata hai. Sirf odd centres aazmaane wali palindrome search "abba" chhod deti hai. In-place write kisi character ko padhne se pehle hi mita sakta hai.

> **Note:** Ye 5 patterns saadi strings aur zyada se zyada ek hash map par chalte hain. Tumhe har ek ki chhoti detail sahi karni hai, aur ye lesson apna time wahin lagata hai.
