Write the class `Bus<E>`, which delivers events of type `E` to listeners by **topic**. The interface `Listener<T>` with `void on(T event)` is given.

- `boolean subscribe(String topic, Listener<? super E> l)`: add `l` at the end of the topic's list. If that same object is already there, change nothing and return `false`.
- `boolean unsubscribe(String topic, Listener<? super E> l)`: take `l` off; `false` if it was not on the list.
- `int publish(String topic, E event)`: call `on(event)` of the listeners on the topic **when the call starts**, in list order, and return how many you called.

A listener may subscribe or unsubscribe while being called; that counts only from the next `publish`.

The program uses one bus for words and one for numbers, with one `Listener<Object>` per stall on both. `once` adds a new listener that leaves the topic after its first event. `relay` adds one that, on its first event, leaves and subscribes the stall's own listener to the same topic.
