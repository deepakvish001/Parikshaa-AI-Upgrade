Ek chat page model ka text likhte likhte dikhata hai. Text chhote **pieces** mein aata hai. Model ko kuch **stop strings** par rukna hai, aur jis stop string par text khatam hota hai uska koi hissa reader ko kabhi nahi dikhna chahiye. Jo bhej diya wo wapas nahi liya ja sakta.

Text ko letter by letter padho, pieces ke aar paar. Text us pehle letter par **rukta** hai jiske baad ab tak padha text kisi stop string par khatam hota hai. Agar us letter par kai stop strings khatam hoti hain, to sabse lambi maani jaati hai. Us stop string se pehle ka sab dikhana hai; stop string aur uske baad ka sab phenk diya jaata hai.

Har piece ke baad **jitna safe hai utna** bhejo:

- Agar text ruk gaya hai, to stop string se pehle jo bacha hai wo bhejo. Baad ke saare pieces ke liye kuch mat bhejo.
- Agar nahi, to text ka wo **sabse lamba** ant rok kar rakho jo kisi stop string ki shuruaat bhi hai (us poori stop string se chhota), aur usse pehle ke saare letters bhejo jo abhi tak nahi bheje. Aisa ant na ho to kuch mat roko.

Aakhri piece ke baad agar text kabhi nahi ruka, to jo ruka hua rakha hai wo bhej do.

**`send_safely(pieces, stops)` likho.** Dono strings ki lists hain. Pieces se ek zyada strings ki list return karo: har piece ke baad kya bheja, aur ant mein aakhri hissa. Jahan kuch nahi bheja wahan `""` rakho.
