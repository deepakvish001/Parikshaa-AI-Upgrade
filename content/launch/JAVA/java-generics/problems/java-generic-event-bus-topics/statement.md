A village fair sends messages to its stalls. One bus carries words, another carries numbers, and every message goes out on a **topic**.

**Write the class `Bus<E>`** for events of type `E`. The interface `Listener<T>` with `void on(T event)` is given.

- `boolean subscribe(String topic, Listener<? super E> l)` adds `l` at the end of the topic's list. If that same object is already on the list, change nothing and return `false`.
- `boolean unsubscribe(String topic, Listener<? super E> l)` takes `l` off the topic. Return `false` if it was not on it.
- `int publish(String topic, E event)` calls `on(event)` of the listeners that are on the topic **when the call starts**, in list order, and returns how many it called.

A listener may subscribe or unsubscribe while it is being called. Such a change counts only from the next `publish`.

The program around the class is written for you. Each stall has one `Listener<Object>`, used on both buses. `once` adds a new listener that leaves the topic after its first event. `relay` adds a new listener that, on its first event, leaves and subscribes the stall's own listener to the same topic.
