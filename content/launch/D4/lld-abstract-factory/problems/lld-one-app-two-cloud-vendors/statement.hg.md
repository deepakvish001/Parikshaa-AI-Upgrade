**`NimbusCloud`, `StratusCloud` aur `OrderApp` classes likho**, taaki ek hi app kisi bhi cloud vendor par chale aur use kabhi pata na ho ki vendor kaun hai.

Chaar interfaces diye hue hain:

- `Store`: `name()`, `keep(size)` true return karta hai agar file rakh li gayi, `used()` saari rakhi hui files ka size hai.
- `Queue`: `name()`, `push(text)`, `pop()` ek text nikalkar return karta hai, khaali ho to `""`.
- `Mail`: `name()`, `send(to)` wo line return karta hai jo bheji gayi.
- `Cloud`: `makeStore(purpose)`, `makeQueue(purpose)`, `makeMail(purpose)`. Har call ek naya object return karta hai.

| | `NimbusCloud(app)` | `StratusCloud(app)` |
|---|---|---|
| naam ka base | `app-purpose`, har `_` ki jagah `-` | `purpose_app`, har `-` ki jagah `_` |
| sabse lamba naam | 16 characters | 14 characters |
| `keep(size)` mana karta hai | 100 se badi file | wo file jo `used()` ko 300 se upar le jaaye |
| `pop()` nikalta hai | sabse purana text | sabse naya text |
| `send(to)` return karta hai | `name>to` | `to@name` |

**Naam.** Naam matlab base, jo end se sabse lambi length tak kaata gaya ho. Agar isi cloud object ne wo naam pehle hi kisi store, queue ya mail ko de diya hai, to wo endings 2, 3, 4, … try karta hai aur pehla khaali naam leta hai. Ending Nimbus par `-2` hai aur Stratus par `_2`. Base ko aur chhota kaata jaata hai, taaki base aur ending milkar sabse lambi length mein aa jaayein. Do cloud objects ek doosre ke naam nahi jaante.

`OrderApp(cloud, area)` ek baar aur isi kram mein banata hai: `area-files` ke liye store, `area-jobs` ke liye queue aur `area-mail` ke liye mail.

- `place(buyer, size)`: store is size ka bill rakhta hai aur buyer queue mein jaata hai; `ok` return hota hai. Store mana kare to queue mein kuch nahi jaata; `refused` return hota hai.
- `work()`: queue se ek buyer nikalta hai, use mail bhejta hai aur bheji gayi line return karta hai. Queue khaali ho to `idle` return karta hai.
- `names()`: store, queue aur mail ke naamon ki list.
- `used()`: store kitna istemal ho chuka hai.

Program tumhara app apne ek cloud par bhi chalata hai. Python mein methods ke naam `make_store`, `make_queue` aur `make_mail` hain.
