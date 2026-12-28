The travel desk's booking tool talks to a railway server over a bad network. The program in the editor runs, but the desk gets complaints:

- some travellers hold **two seats for one order**;
- some were told that the booking failed, and a ticket turned up later;
- one traveller waited many minutes, partly after the last try was already over.

**Find what is wrong and repair `book(server, order, who, train, tries, base, cap)`.** It handles one order and may call `server.call(key, train)` several times. `key` is any text you choose. The reply is a pair `(word, ticket)`:

- `booked`: the seat is held under this ticket number.
- `full`: the train has no seat left. Nothing was booked for this key.
- `timeout`: no reply came. The server may have booked the seat or may never have seen the call; you cannot tell.
- `down`: the server refused at once. This call booked nothing.

The server remembers every key for which it holds a ticket. A call with such a key gets the **same ticket** again, whatever the train, and no new seat is taken. Any other key that reaches the server takes a new seat if one is left.

What the desk wants:

1. At most `tries` calls for an order. After `booked` or `full` there is no further call.
2. Between two tries the desk waits. The wait after try $k$ (from 1) is $\min(\text{cap}, \text{base} \cdot 2^{k-1})$ seconds. There is no wait after the last try.
3. One order takes **at most one seat**. Different orders are different wishes: the same traveller may order the same train twice and must then get two seats.
4. Return `(status, ticket, waited)`. The status is `booked` with its ticket, or `full`. When all tries are used up it is `unsure` if at least one of them was a `timeout`, else `failed`. Without a ticket return 0. `waited` is the sum of the order's waits.

`order` is a number that no other order of the case has. Within a case the server keeps its memory from order to order.
