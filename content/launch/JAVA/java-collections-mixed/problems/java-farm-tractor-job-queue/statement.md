Write the class `Dispatcher` for one tractor. A free tractor takes the waiting job with the **highest priority**; among equal priorities, the job **added first**.

- `boolean add(String name, int priority)`: add a waiting job. `false` if a job of that name is already waiting.
- `boolean cancel(String name)`: remove a waiting job. `false` if none is waiting.
- `boolean change(String name, int priority)`: give a waiting job a new priority. It **keeps its place** in the order of adding. `false` if none is waiting.
- `String run()`: take the next job, record it as done and return its name, or `null` if nothing waits.
- `List<String> done()`: names of done jobs in order. The program calls it **once**, at the start; the list must show later jobs and refuse changes.

A name may be added again after its job is done or cancelled.
