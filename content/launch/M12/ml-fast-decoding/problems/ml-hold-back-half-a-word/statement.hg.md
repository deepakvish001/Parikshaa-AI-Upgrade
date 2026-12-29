Model ka text **pieces** me aise stream karo ki reader ko use khatam karne wali **stop string** ka koi hissa kabhi na dikhe. Bheja hua wapas nahi liya ja sakta.

Text letter dar letter, pieces ke paar padho. Text us pehle letter par **rukta** hai jiske baad ab tak padha text kisi stop string par khatam ho. Us letter par kai stop strings khatam hon to sabse lambi ginti hai. Us stop string se pehle ka sab dikhana hai; stop string aur baad ka sab phenk do.

Har piece ke baad **jitna safe ho utna** bhejo:

- Text ruk gaya ho to stop string se pehle ka bacha bhejo. Baad ke saare pieces par kuch mat bhejo.
- Warna text ka wo **sabse lamba** ending roko jo kisi stop string ki shuruaat bhi ho (poori stop string se chhota), aur usse pehle ke jo letters nahi bheje wo bhejo. Aisa ending na ho to kuch mat roko.

Aakhri piece ho jaaye aur text kabhi na ruka ho, to jo roka hai wo bhejo.

**`send_safely(pieces, stops)` likho.** Dono strings ki lists hain. Pieces se ek zyada string wali list return karo: har piece ke baad bheja hua, aur ant me aakhri hissa. Jahan kuch nahi bheja wahan `""`.
