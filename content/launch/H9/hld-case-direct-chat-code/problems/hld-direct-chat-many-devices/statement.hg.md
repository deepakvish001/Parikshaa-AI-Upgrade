**Ek class `Chat` likho: do logon ki ek chat ka server wala hissa, jahan dono kai devices chalate hain.** Gaon ki bus me devices ka network chala jaata hai, isliye jawab kho jaate hain aur calls dobara aati hain.

Program ek `Chat(devices, batch)` banata hai. `devices` ek dict hai: dono naamon me se har ek se us vyakti ke devices ki list. Koi device dono ka nahi hota.

- `send(device, key, text)`: device ek message bhejta hai. Use chat ka agla number do, 1, 2, 3 aur aage, aur wo number lautao. `key` device khud chunta hai. Agar **usi device** ne **wahi key** pehle bheji hai, to ye repeat hai: kuch store mat karo aur pehli baar wala number lautao. Doosra device wahi key kisi aur message ke liye le sakta hai.
- `sync(device, saved)`: device kehta hai ki `saved` tak ke numbers wale saare messages usne save kar liye, aur aage ke maangta hai. `saved` ke baad ke agle messages lautao, sabse chhota number pehle, zyada se zyada `batch`, pairs `(number, text)` ki list me. Har device ko chat ke **saare** messages milte hain, uske khud ke bheje hue bhi.
- `read(device, upto)`: vyakti ne is device par `upto` tak ke saare messages padh liye. Tab device ne unhe save bhi kar liya hai. Kuch nahi lautata.
- `mark(number)`: is message ki wo state lautao jo uske bhejne wale ko dikhti hai.
- `unread(person)`: is vyakti ne apne kisi bhi device par sabse bade jis number tak padha hai, usse bade number wale **doosre vyakti ke** messages ki ginti lautao.

**Marks.** States ka order hai `"sent"`, phir `"delivered"`, phir `"read"`. `mark` inme se sabse aage wali sach state lautata hai:

- `"read"`: doosre vyakti ne ise kam se kam ek device par padh liya.
- `"delivered"`: **doosre vyakti** ke kam se kam ek device ne kaha hai ki use save kar liya. Sirf `sync` se lautaya jaana kaafi nahi.
- `"sent"`: warna.

**Der se aayi calls.** `saved` ya `upto` usse chhota ho sakta hai jo usi device ne pehle kaha tha. Jo message ek baar save ya read ho gaya, wo waisa hi rehta hai. Par `sync` hamesha **isi** call ke `saved` se jawab deta hai, kyunki ho sakta hai pichhla jawab raste me kho gaya ho.

Message sirf `read` call se padha hua maana jaata hai; message bhejne se pichhle messages padhe hue nahi maane jaate. `saved` aur `upto` kabhi aakhri diye gaye number se upar nahi hote.

**Java, C++ aur JavaScript me.**

- `devices` Java me `Map<String, List<String>>` hai, C++ me `map<string, vector<string>>`, aur JavaScript me ek `Map`, jisme naam se array milta hai.
- Java aur C++: `sync` `Message` ki list lautata hai, har ek me `number` aur `text`.
- JavaScript: `sync` ek array lautata hai, jiska har item object `{ number, text }` hai.
