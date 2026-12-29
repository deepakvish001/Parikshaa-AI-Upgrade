**Write the classes `NimbusCloud`, `StratusCloud` and `OrderApp`**, so that one app runs on any cloud vendor and never knows which one it has.

Four interfaces are given:

- `Store`: `name()`, `keep(size)` returns true if the file is kept, `used()` is the size of all kept files.
- `Queue`: `name()`, `push(text)`, `pop()` removes one text and returns it, `""` when empty.
- `Mail`: `name()`, `send(to)` returns the line that was sent.
- `Cloud`: `makeStore(purpose)`, `makeQueue(purpose)`, `makeMail(purpose)`. Each call returns a new object.

| | `NimbusCloud(app)` | `StratusCloud(app)` |
|---|---|---|
| base of a name | `app-purpose`, every `_` becomes `-` | `purpose_app`, every `-` becomes `_` |
| longest name | 16 characters | 14 characters |
| `keep(size)` refuses | a file larger than 100 | a file that would bring `used()` over 300 |
| `pop()` takes | the oldest text | the newest text |
| `send(to)` returns | `name>to` | `to@name` |

**Names.** A name is the base, cut at the end to the longest length. If this cloud object has already given that name, to a store, a queue or a mail, it tries the endings 2, 3, 4, … and takes the first free name. The ending is `-2` at Nimbus and `_2` at Stratus. The base is cut shorter, so that base and ending together fit the longest length. Two cloud objects know nothing of each other's names.

`OrderApp(cloud, area)` makes, once and in this order, a store for `area-files`, a queue for `area-jobs` and a mail for `area-mail`.

- `place(buyer, size)`: the store keeps the bill of this size and the buyer goes into the queue; returns `ok`. If the store refuses, nothing goes into the queue; returns `refused`.
- `work()`: takes one buyer from the queue, sends the mail to them and returns the sent line. Returns `idle` when the queue is empty.
- `names()`: the list of the names of store, queue and mail.
- `used()`: what the store has used.

The program also runs your app on a cloud of its own. In Python the methods are `make_store`, `make_queue` and `make_mail`.
